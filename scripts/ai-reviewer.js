const fs = require('fs');
const { execSync } = require('child_process');
require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');
const { Octokit } = require('@octokit/rest');

/**
 * Enhanced AI Code Reviewer
 * Fixes critical issues:
 * 1. No hard truncation - processes all files
 * 2. Increased output tokens (16,384 vs 4,096)
 * 3. File-by-file chunking with context
 * 4. Priority-based review (security files first)
 * 5. Full file context extraction
 * 6. Comprehensive metrics and logging
 */

// Configuration
const CONFIG = {
  MAX_OUTPUT_TOKENS: 16384, // 4x increase from original
  MAX_FILES_PER_CHUNK: 5, // Review 5 files at a time max
  MAX_LINES_PER_FILE: 1000, // Files larger than this get summarized
  CONTEXT_LINES: 3, // Lines of context around changes
  MODEL: 'claude-sonnet-4-5-20250929',
  PRIORITY_PATTERNS: [
    /auth|security|login|password|token|jwt|session/i,
    /api|route|endpoint|handler/i,
    /database|migration|schema|sql/i,
    /payment|billing|transaction/i,
  ],
};

// Metrics tracking
const metrics = {
  totalFiles: 0,
  filesReviewed: 0,
  filesSkipped: 0,
  totalLines: 0,
  tokensUsed: 0,
  reviewChunks: 0,
  highPriorityFiles: 0,
  startTime: Date.now(),
};

/**
 * Parse git diff to extract file-level changes
 */
function parseDiff(diffContent) {
  const files = [];
  const fileRegex = /^diff --git a\/(.*?) b\/(.*?)$/gm;
  const chunks = diffContent.split(/^diff --git/m).filter(Boolean);

  for (const chunk of chunks) {
    const fullChunk = 'diff --git' + chunk;
    const match = /^diff --git a\/(.*?) b\/(.*?)$/m.exec(fullChunk);

    if (!match) continue;

    const filePath = match[2];
    const lines = fullChunk.split('\n');

    // Calculate added/removed lines
    const addedLines = lines.filter(l => l.startsWith('+')).length;
    const removedLines = lines.filter(l => l.startsWith('-')).length;
    const totalChanges = addedLines + removedLines;

    // Determine file type and priority
    const ext = filePath.split('.').pop();
    const priority = calculateFilePriority(filePath, fullChunk);

    files.push({
      path: filePath,
      diff: fullChunk,
      addedLines,
      removedLines,
      totalChanges,
      extension: ext,
      priority,
      size: fullChunk.length,
    });
  }

  return files;
}

/**
 * Calculate file priority based on patterns and changes
 */
function calculateFilePriority(filePath, content) {
  const pathLower = filePath.toLowerCase();
  const contentLower = content.toLowerCase();

  // Critical security/auth files - HIGHEST priority
  if (
    CONFIG.PRIORITY_PATTERNS[0].test(pathLower) ||
    CONFIG.PRIORITY_PATTERNS[0].test(contentLower)
  ) {
    return 4;
  }

  // API/Routes - HIGH priority
  if (
    CONFIG.PRIORITY_PATTERNS[1].test(pathLower) ||
    pathLower.includes('api') ||
    pathLower.includes('route')
  ) {
    return 3;
  }

  // Database/Schema - MEDIUM-HIGH priority
  if (CONFIG.PRIORITY_PATTERNS[2].test(pathLower)) {
    return 2;
  }

  // Everything else - NORMAL priority
  return 1;
}

/**
 * Attempt to get full file content for better context
 */
function getFullFileContent(filePath) {
  try {
    // Check if file exists in working directory
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const lines = content.split('\n');

      // If file is too large, just return the diff
      if (lines.length > CONFIG.MAX_LINES_PER_FILE) {
        return null; // Will use diff only
      }

      return content;
    }
  } catch (error) {
    // File might be deleted or renamed, that's okay
    return null;
  }
  return null;
}

/**
 * Extract relevant context around changes
 */
function extractContextualInfo(file) {
  const fullContent = getFullFileContent(file.path);

  if (fullContent) {
    // Count total lines for metrics
    const totalLines = fullContent.split('\n').length;
    return {
      hasFullContext: true,
      fullContent: fullContent,
      totalLines,
      summary: `Full file: ${totalLines} lines`,
    };
  }

  return {
    hasFullContext: false,
    fullContent: null,
    totalLines: file.addedLines + file.removedLines,
    summary: `Diff only: +${file.addedLines}/-${file.removedLines} lines`,
  };
}

/**
 * Group files into review chunks
 */
function createReviewChunks(files) {
  // Sort by priority (highest first), then by size (largest first)
  const sortedFiles = [...files].sort((a, b) => {
    if (b.priority !== a.priority) {
      return b.priority - a.priority;
    }
    return b.totalChanges - a.totalChanges;
  });

  const chunks = [];
  let currentChunk = [];
  let currentChunkSize = 0;
  const MAX_CHUNK_SIZE = 80000; // ~20K tokens, safe for 200K context window

  for (const file of sortedFiles) {
    const contextInfo = extractContextualInfo(file);
    const fileSize = contextInfo.fullContent
      ? contextInfo.fullContent.length
      : file.size;

    // Start new chunk if:
    // 1. Current chunk would be too large
    // 2. Already have MAX_FILES_PER_CHUNK files
    if (
      (currentChunkSize + fileSize > MAX_CHUNK_SIZE &&
        currentChunk.length > 0) ||
      currentChunk.length >= CONFIG.MAX_FILES_PER_CHUNK
    ) {
      chunks.push(currentChunk);
      currentChunk = [];
      currentChunkSize = 0;
    }

    currentChunk.push({
      ...file,
      context: contextInfo,
    });
    currentChunkSize += fileSize;
  }

  if (currentChunk.length > 0) {
    chunks.push(currentChunk);
  }

  return chunks;
}

/**
 * Generate review prompt for a chunk of files
 */
function generateChunkPrompt(filesInChunk, chunkIndex, totalChunks) {
  const fileDescriptions = filesInChunk
    .map(
      f =>
        `- **${f.path}** (Priority: ${getPriorityLabel(f.priority)}, ${f.context.summary})`
    )
    .join('\n');

  let prompt = `You are an expert Senior Software Engineer and Security Architect reviewing code in 2026.

${totalChunks > 1 ? `📦 **Review Chunk ${chunkIndex + 1} of ${totalChunks}**\n` : ''}

## Files in This Review:
${fileDescriptions}

## Your Review Goals:
Focus on 2026 best practices in:
- **Security**: OWASP Top 10, zero-trust principles, SQL injection, XSS, CSRF, secrets exposure
- **Logic Errors**: Race conditions, null pointer issues, edge cases
- **Performance**: Unnecessary re-renders, memory leaks, N+1 queries, bundle size
- **Architecture**: SOLID principles, separation of concerns, maintainability
- **Type Safety**: TypeScript usage, proper typing, any usage

## IMPORTANT OUTPUT FORMAT:

**If NO significant issues found in this chunk:**
Start with:
## ✅ Chunk ${chunkIndex + 1}: No Critical Issues

Then provide brief summary of what was reviewed.

**If issues ARE found:**
For EACH issue, use this EXACT structure:

---
### 🔴 Issue Found: [Brief Title]

**File:** \`${filesInChunk[0]?.path || '[file]'}\`

**Issue Level:** \`HIGH\` | \`MEDIUM\` | \`LOW\`

**Code Snippet:**
\`\`\`[language]
[problematic code]
\`\`\`

**Impact:**
[Specific security/performance/logic impact]

**What to Do Next:**
1. [Action item 1]
2. [Action item 2]

**Recommended Fix:**
\`\`\`[language]
[corrected code]
\`\`\`
---

## Code to Review:

`;

  // Add each file's content
  for (const file of filesInChunk) {
    prompt += `\n### File: ${file.path}\n`;
    prompt += `Priority: ${getPriorityLabel(file.priority)} | Changes: +${file.addedLines}/-${file.removedLines}\n\n`;

    if (file.context.hasFullContext) {
      prompt += `**Full File Content (for complete context):**\n\`\`\`${file.extension}\n`;
      prompt += file.context.fullContent;
      prompt += `\n\`\`\`\n\n`;
      prompt += `**Git Diff (changes made):**\n\`\`\`diff\n`;
      prompt += file.diff;
      prompt += `\n\`\`\`\n\n`;
    } else {
      prompt += `**Git Diff:**\n\`\`\`diff\n`;
      prompt += file.diff;
      prompt += `\n\`\`\`\n\n`;
    }
  }

  return prompt;
}

/**
 * Get priority label for display
 */
function getPriorityLabel(priority) {
  const labels = {
    4: '🔴 CRITICAL',
    3: '🟠 HIGH',
    2: '🟡 MEDIUM',
    1: '🟢 NORMAL',
  };
  return labels[priority] || 'NORMAL';
}

/**
 * Review a single chunk of files
 */
async function reviewChunk(anthropic, filesInChunk, chunkIndex, totalChunks) {
  const prompt = generateChunkPrompt(filesInChunk, chunkIndex, totalChunks);

  console.log(`\n📋 Reviewing chunk ${chunkIndex + 1}/${totalChunks}:`);
  filesInChunk.forEach(f => {
    console.log(`   - ${f.path} (${getPriorityLabel(f.priority)})`);
  });

  try {
    const message = await anthropic.messages.create({
      model: CONFIG.MODEL,
      max_tokens: CONFIG.MAX_OUTPUT_TOKENS,
      messages: [{ role: 'user', content: prompt }],
    });

    const review = message.content[0].text;

    // Update metrics
    metrics.tokensUsed +=
      message.usage.input_tokens + message.usage.output_tokens;
    metrics.filesReviewed += filesInChunk.length;
    metrics.reviewChunks++;

    // Check if response was truncated
    if (message.stop_reason === 'max_tokens') {
      console.warn(
        `⚠️  WARNING: Response truncated for chunk ${chunkIndex + 1}`
      );
      console.warn(
        `   Consider reducing MAX_FILES_PER_CHUNK or increasing MAX_OUTPUT_TOKENS`
      );
    }

    return {
      review,
      truncated: message.stop_reason === 'max_tokens',
      inputTokens: message.usage.input_tokens,
      outputTokens: message.usage.output_tokens,
      filesReviewed: filesInChunk.map(f => f.path),
    };
  } catch (error) {
    console.error(`❌ Error reviewing chunk ${chunkIndex + 1}:`, error.message);
    throw error;
  }
}

/**
 * Combine multiple chunk reviews into final report
 */
function combineReviews(chunkReviews, files) {
  let finalReport = `# 🤖 AI Code Review (Enhanced - Claude 4.5 Sonnet)\n\n`;

  // Add metrics summary
  const duration = ((Date.now() - metrics.startTime) / 1000).toFixed(2);
  finalReport += `## 📊 Review Metrics\n\n`;
  finalReport += `- **Files Analyzed:** ${metrics.filesReviewed}/${metrics.totalFiles}\n`;
  finalReport += `- **High Priority Files:** ${metrics.highPriorityFiles}\n`;
  finalReport += `- **Review Chunks:** ${metrics.reviewChunks}\n`;
  finalReport += `- **Total Tokens Used:** ${metrics.tokensUsed.toLocaleString()}\n`;
  finalReport += `- **Review Duration:** ${duration}s\n`;
  finalReport += `- **Lines Changed:** +${metrics.totalLines} lines\n\n`;

  // Check for coverage issues
  if (metrics.filesSkipped > 0) {
    finalReport += `⚠️ **Warning:** ${metrics.filesSkipped} files were skipped due to size limits.\n\n`;
  }

  // Add chunk reviews
  if (chunkReviews.length > 1) {
    finalReport += `## 📦 Review Summary\n\n`;
    finalReport += `This review was performed in ${chunkReviews.length} chunks to ensure thorough analysis:\n\n`;
  }

  chunkReviews.forEach((chunkReview, index) => {
    if (chunkReview.truncated) {
      finalReport += `⚠️ **Chunk ${index + 1} was truncated** - some issues may not be fully documented.\n\n`;
    }
    finalReport += chunkReview.review + '\n\n';
    finalReport += `---\n\n`;
  });

  // Add file coverage summary
  finalReport += `## 📁 Files Reviewed\n\n`;
  const priorityGroups = {
    4: [],
    3: [],
    2: [],
    1: [],
  };

  files.forEach(f => {
    priorityGroups[f.priority].push(f);
  });

  Object.keys(priorityGroups)
    .reverse()
    .forEach(priority => {
      const filesInGroup = priorityGroups[priority];
      if (filesInGroup.length > 0) {
        finalReport += `### ${getPriorityLabel(parseInt(priority))}\n`;
        filesInGroup.forEach(f => {
          finalReport += `- \`${f.path}\` (+${f.addedLines}/-${f.removedLines})\n`;
        });
        finalReport += `\n`;
      }
    });

  return finalReport;
}

/**
 * Main review function
 */
async function main() {
  console.log('🚀 Enhanced AI Code Reviewer Starting...\n');

  // Validate environment
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('❌ Error: ANTHROPIC_API_KEY is not set');
    process.exit(1);
  }

  const diffPath = process.argv[2];
  if (!diffPath) {
    console.error('❌ Error: No diff file provided');
    process.exit(1);
  }

  // Read diff content
  let diffContent;
  try {
    diffContent = fs.readFileSync(diffPath, 'utf-8');
  } catch (err) {
    console.error(`❌ Error reading diff file: ${err.message}`);
    process.exit(1);
  }

  if (!diffContent || diffContent.trim().length === 0) {
    console.log('✅ No changes detected in diff.');
    return;
  }

  console.log(`📄 Diff size: ${(diffContent.length / 1024).toFixed(2)} KB`);

  // Parse diff into files
  const files = parseDiff(diffContent);
  metrics.totalFiles = files.length;
  metrics.totalLines = files.reduce((sum, f) => sum + f.addedLines, 0);
  metrics.highPriorityFiles = files.filter(f => f.priority >= 3).length;

  console.log(`\n📊 Found ${files.length} changed files:`);
  console.log(`   - Critical/High Priority: ${metrics.highPriorityFiles}`);
  console.log(`   - Total lines added: ${metrics.totalLines}`);

  if (files.length === 0) {
    console.log('✅ No files to review.');
    return;
  }

  // Create review chunks
  const chunks = createReviewChunks(files);
  console.log(`\n📦 Created ${chunks.length} review chunks`);

  if (chunks.length > 10) {
    console.warn(`\n⚠️  WARNING: ${chunks.length} chunks detected!`);
    console.warn(
      `   This is a very large change. Consider breaking into smaller PRs.`
    );
    console.warn(`   Review quality may degrade with such large changesets.\n`);
  }

  // Initialize Anthropic client
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  // Review each chunk
  const chunkReviews = [];
  for (let i = 0; i < chunks.length; i++) {
    try {
      const result = await reviewChunk(anthropic, chunks[i], i, chunks.length);
      chunkReviews.push(result);

      // Add small delay between chunks to avoid rate limiting
      if (i < chunks.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    } catch (error) {
      console.error(`❌ Failed to review chunk ${i + 1}:`, error.message);
      // Continue with other chunks even if one fails
      chunkReviews.push({
        review: `## ❌ Error Reviewing Chunk ${i + 1}\n\nFailed to review this chunk due to: ${error.message}`,
        truncated: false,
        inputTokens: 0,
        outputTokens: 0,
        filesReviewed: chunks[i].map(f => f.path),
      });
    }
  }

  // Combine all reviews
  const finalReport = combineReviews(chunkReviews, files);
  console.log('\n' + finalReport);

  // Post to GitHub if in CI
  if (process.env.ACT === 'true') {
    console.log(
      '\n✅ Review completed (running in act - skipping GitHub comment)'
    );
    return;
  }

  if (process.env.GITHUB_TOKEN && process.env.CI) {
    try {
      const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
      const owner = process.env.REPO_OWNER;
      const repo = process.env.REPO_NAME;

      if (process.env.EVENT_NAME === 'pull_request' && process.env.PR_NUMBER) {
        const issue_number = parseInt(process.env.PR_NUMBER);
        await octokit.issues.createComment({
          owner,
          repo,
          issue_number,
          body: finalReport,
        });
        console.log(`\n✅ Review posted to PR #${issue_number}`);
      } else if (process.env.EVENT_NAME === 'push' && process.env.COMMIT_SHA) {
        const commit_sha = process.env.COMMIT_SHA;
        await octokit.repos.createCommitComment({
          owner,
          repo,
          commit_sha,
          body: finalReport,
        });
        console.log(`\n✅ Review posted to commit ${commit_sha}`);
      }
    } catch (error) {
      console.error('❌ Error posting to GitHub:', error.message);
      // Don't fail the entire review if GitHub posting fails
    }
  }

  // Print final metrics
  console.log('\n📊 Final Metrics:');
  console.log(
    `   - Files reviewed: ${metrics.filesReviewed}/${metrics.totalFiles}`
  );
  console.log(`   - Tokens used: ${metrics.tokensUsed.toLocaleString()}`);
  console.log(`   - Review chunks: ${metrics.reviewChunks}`);
  console.log(
    `   - Duration: ${((Date.now() - metrics.startTime) / 1000).toFixed(2)}s`
  );
  console.log('\n✅ Enhanced AI Review Complete!\n');
}

main().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
