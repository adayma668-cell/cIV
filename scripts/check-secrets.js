#!/usr/bin/env node

/**
 * Custom Secret Detection Script for cIV Project
 * Checks for hardcoded secrets, API keys, and sensitive information in staged files
 * Complements commitlint with additional custom patterns
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

// Patterns to detect various types of secrets
const SECRET_PATTERNS = [
  {
    name: 'Generic API Key',
    pattern:
      /(?:api[_-]?key|apikey|api[_-]?token)\s*[:=]\s*['"]?([a-zA-Z0-9_\-]{20,})['"]?/gi,
    severity: 'HIGH',
  },
  {
    name: 'AWS Access Key ID',
    pattern: /AKIA[0-9A-Z]{16}/g,
    severity: 'CRITICAL',
  },
  {
    name: 'AWS Secret Key',
    pattern:
      /aws[_-]?secret[_-]?access[_-]?key\s*[:=]\s*['"]?([a-zA-Z0-9/+=]{40})['"]?/gi,
    severity: 'CRITICAL',
  },
  {
    name: 'Anthropic API Key',
    pattern: /sk-ant-api03-[a-zA-Z0-9_-]{95}/g,
    severity: 'CRITICAL',
  },
  {
    name: 'OpenAI API Key',
    pattern: /sk-[a-zA-Z0-9]{48}/g,
    severity: 'CRITICAL',
  },
  {
    name: 'GitHub Token',
    pattern: /gh[ps]_[a-zA-Z0-9]{36,}/g,
    severity: 'HIGH',
  },
  {
    name: 'Supabase Keys',
    pattern:
      /(?:supabase[_-]?(?:service[_-]?role[_-]?)?key)\s*[:=]\s*['"]([^'"]{20,})['"](?!\s*\/\/\s*placeholder|test|example)/gi,
    severity: 'CRITICAL',
  },
  {
    name: 'Database Connection String',
    pattern:
      /(?:DATABASE_URL|DIRECT_URL)\s*=\s*['"]?(?:postgresql|postgres):\/\/[^:]+:[^@]+@[^\s'"]+['"]?/gi,
    severity: 'CRITICAL',
  },
  {
    name: 'Generic Secret/Token',
    pattern:
      /(?:secret|token|password|passwd|pwd)\s*[:=]\s*['"]([^'"]{8,})['"](?!\s*\/\/\s*placeholder|test|example|dummy)/gi,
    severity: 'MEDIUM',
  },
  {
    name: 'Private Key Header',
    pattern: /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/g,
    severity: 'CRITICAL',
  },
  {
    name: 'JSON Web Token',
    pattern: /eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/g,
    severity: 'MEDIUM',
  },
  {
    name: 'Sentry DSN',
    pattern: /https:\/\/[a-zA-Z0-9]+@[a-zA-Z0-9]+\.ingest\.sentry\.io\/\d+/g,
    severity: 'HIGH',
  },
];

// Files and directories to always exclude
const EXCLUDE_PATTERNS = [
  'node_modules/',
  '.next/',
  'dist/',
  'build/',
  '.git/',
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  'scripts/check-secrets.js', // Don't scan this file
  'GIT_WORKFLOW_ANALYSIS.md', // Analysis document
];

// File extensions to check
const INCLUDE_EXTENSIONS = [
  '.js',
  '.ts',
  '.jsx',
  '.tsx',
  '.json',
  '.env',
  '.yaml',
  '.yml',
  '.toml',
  '.ini',
  '.conf',
  '.config',
  '.md',
  '.mjs',
  '.cjs',
];

/**
 * Get list of staged files for commit
 */
function getStagedFiles() {
  try {
    const output = execSync('git diff --cached --name-only --diff-filter=ACM', {
      encoding: 'utf-8',
    });
    return output
      .trim()
      .split('\n')
      .filter(file => file.length > 0);
  } catch (error) {
    // If not in a git repo or no staged files, return empty array
    return [];
  }
}

/**
 * Check if file should be scanned
 */
function shouldScanFile(filePath) {
  // Check if file is excluded
  for (const pattern of EXCLUDE_PATTERNS) {
    if (filePath.includes(pattern)) {
      return false;
    }
  }

  // Check if file has a scannable extension
  const ext = path.extname(filePath).toLowerCase();
  return INCLUDE_EXTENSIONS.includes(ext);
}

/**
 * Check if a file should never be committed (like .env files)
 */
function isForbiddenFile(filePath) {
  const forbidden = [
    /\.env$/,
    /\.env\.local$/,
    /\.env\.development$/,
    /\.env\.production$/,
    /\.env\.test$/,
    /\.env\..*$/,
    /\.act-secrets$/,
    /credentials$/,
    /\.aws\/credentials$/,
    /\.ssh\/id_rsa$/,
    /\.ssh\/id_dsa$/,
    /\.pem$/,
    /\.key$/,
    /\.keystore$/,
  ];

  return forbidden.some(pattern => pattern.test(filePath));
}

/**
 * Scan file content for secrets
 */
function scanFileContent(filePath, content) {
  const findings = [];

  for (const { name, pattern, severity } of SECRET_PATTERNS) {
    const matches = content.matchAll(pattern);
    for (const match of matches) {
      // Get line number
      const beforeMatch = content.substring(0, match.index);
      const lineNumber = (beforeMatch.match(/\n/g) || []).length + 1;

      // Get the matched text (redact if it's a full secret)
      let matchedText = match[0];
      if (matchedText.length > 50) {
        matchedText =
          matchedText.substring(0, 20) +
          '...[REDACTED]...' +
          matchedText.slice(-10);
      }

      findings.push({
        file: filePath,
        line: lineNumber,
        type: name,
        severity,
        match: matchedText,
      });
    }
  }

  return findings;
}

/**
 * Main function
 */
function main() {
  console.log(
    `\n${colors.cyan}🔒 Running Custom Secret Detection for cIV...${colors.reset}\n`
  );

  const stagedFiles = getStagedFiles();

  if (stagedFiles.length === 0) {
    console.log(
      `${colors.yellow}⚠️  No staged files to check${colors.reset}\n`
    );
    return 0;
  }

  console.log(
    `${colors.blue}📝 Scanning ${stagedFiles.length} staged file(s)...${colors.reset}\n`
  );

  let hasErrors = false;
  let hasCritical = false;
  const allFindings = [];

  // Check for forbidden files
  const forbiddenFiles = stagedFiles.filter(isForbiddenFile);
  if (forbiddenFiles.length > 0) {
    hasErrors = true;
    hasCritical = true;
    console.log(
      `${colors.red}❌ CRITICAL: Forbidden files detected!${colors.reset}\n`
    );
    forbiddenFiles.forEach(file => {
      console.log(`   ${colors.red}✗${colors.reset} ${file}`);
      console.log(
        `     ${colors.yellow}⚠️  This file should NEVER be committed!${colors.reset}\n`
      );
    });
  }

  // Scan file contents
  for (const filePath of stagedFiles) {
    if (!shouldScanFile(filePath)) {
      continue;
    }

    try {
      // Check if file exists (it might have been deleted)
      if (!fs.existsSync(filePath)) {
        continue;
      }

      const content = fs.readFileSync(filePath, 'utf-8');
      const findings = scanFileContent(filePath, content);

      if (findings.length > 0) {
        allFindings.push(...findings);
        hasErrors = true;

        if (findings.some(f => f.severity === 'CRITICAL')) {
          hasCritical = true;
        }
      }
    } catch (error) {
      // Skip files that can't be read (binary, etc.)
      continue;
    }
  }

  // Report findings
  if (allFindings.length > 0) {
    console.log(
      `${colors.red}❌ Found ${allFindings.length} potential secret(s):\n${colors.reset}`
    );

    // Group by severity
    const critical = allFindings.filter(f => f.severity === 'CRITICAL');
    const high = allFindings.filter(f => f.severity === 'HIGH');
    const medium = allFindings.filter(f => f.severity === 'MEDIUM');

    const printFindings = (findings, severityColor) => {
      findings.forEach(({ file, line, type, severity, match }) => {
        console.log(`   ${severityColor}[${severity}]${colors.reset} ${type}`);
        console.log(`   📄 File: ${colors.cyan}${file}:${line}${colors.reset}`);
        console.log(`   🔍 Found: ${colors.yellow}${match}${colors.reset}\n`);
      });
    };

    if (critical.length > 0) {
      console.log(
        `${colors.red}🚨 CRITICAL Issues (${critical.length}):${colors.reset}\n`
      );
      printFindings(critical, colors.red);
    }

    if (high.length > 0) {
      console.log(
        `${colors.magenta}⚠️  HIGH Priority Issues (${high.length}):${colors.reset}\n`
      );
      printFindings(high, colors.magenta);
    }

    if (medium.length > 0) {
      console.log(
        `${colors.yellow}⚡ MEDIUM Priority Issues (${medium.length}):${colors.reset}\n`
      );
      printFindings(medium, colors.yellow);
    }
  }

  // Final summary
  if (hasErrors) {
    console.log(
      `\n${colors.red}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`
    );
    console.log(`${colors.red}❌ SECRET DETECTION FAILED${colors.reset}`);
    console.log(
      `${colors.red}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n`
    );
    console.log(
      `${colors.yellow}⚠️  Please review and fix the issues above before committing.${colors.reset}`
    );
    console.log(
      `${colors.yellow}⚠️  Remove any hardcoded secrets and use environment variables instead.${colors.reset}\n`
    );
    console.log(`${colors.cyan}💡 Tips:${colors.reset}`);
    console.log(
      `   • Use .env files for secrets (they should be in .gitignore)`
    );
    console.log(
      `   • Use environment variables in CI/CD (GitHub Secrets, Vercel Env Vars)`
    );
    console.log(`   • Never commit API keys, passwords, or tokens`);
    console.log(
      `   • Use secret management tools (Doppler, Vault, AWS Secrets Manager)\n`
    );

    if (hasCritical) {
      console.log(
        `${colors.red}🚨 CRITICAL secrets detected! Aborting commit.${colors.reset}\n`
      );
    }

    return 1;
  } else {
    console.log(
      `${colors.green}✅ No secrets detected in staged files!${colors.reset}\n`
    );
    return 0;
  }
}

// Run the script
const exitCode = main();
process.exit(exitCode);
