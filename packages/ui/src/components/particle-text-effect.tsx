// 'use client';

// This entire component has been commented out to disable splash screen functionality

// import { useEffect, useRef } from 'react';

// interface Vector2D {
//   x: number;
//   y: number;
// }

// class Particle {
//   pos: Vector2D = { x: 0, y: 0 };
//   vel: Vector2D = { x: 0, y: 0 };
//   acc: Vector2D = { x: 0, y: 0 };
//   target: Vector2D = { x: 0, y: 0 };

//   closeEnoughTarget = 100;
//   maxSpeed = 1.0;
//   maxForce = 0.1;
//   particleSize = 10;
//   isKilled = false;

//   startColor = { r: 0, g: 0, b: 0 };
//   targetColor = { r: 0, g: 0, b: 0 };
//   colorWeight = 0;
//   colorBlendRate = 0.01;

//   move() {
//     // Check if particle is close enough to its target to slow down
//     let proximityMult = 1;
//     const distance = Math.sqrt(
//       Math.pow(this.pos.x - this.target.x, 2) +
//         Math.pow(this.pos.y - this.target.y, 2)
//     );

//     if (distance < this.closeEnoughTarget) {
//       proximityMult = distance / this.closeEnoughTarget;
//     }

//     // Add force towards target
//     const towardsTarget = {
//       x: this.target.x - this.pos.x,
//       y: this.target.y - this.pos.y,
//     };

//     const magnitude = Math.sqrt(
//       towardsTarget.x * towardsTarget.x + towardsTarget.y * towardsTarget.y
//     );
//     if (magnitude > 0) {
//       towardsTarget.x =
//         (towardsTarget.x / magnitude) * this.maxSpeed * proximityMult;
//       towardsTarget.y =
//         (towardsTarget.y / magnitude) * this.maxSpeed * proximityMult;
//     }

//     const steer = {
//       x: towardsTarget.x - this.vel.x,
//       y: towardsTarget.y - this.vel.y,
//     };

//     const steerMagnitude = Math.sqrt(steer.x * steer.x + steer.y * steer.y);
//     if (steerMagnitude > 0) {
//       steer.x = (steer.x / steerMagnitude) * this.maxForce;
//       steer.y = (steer.y / steerMagnitude) * this.maxForce;
//     }

//     this.acc.x += steer.x;
//     this.acc.y += steer.y;

//     // Move particle
//     this.vel.x += this.acc.x;
//     this.vel.y += this.acc.y;
//     this.pos.x += this.vel.x;
//     this.pos.y += this.vel.y;
//     this.acc.x = 0;
//     this.acc.y = 0;
//   }

//   draw(ctx: CanvasRenderingContext2D, drawAsPoints: boolean) {
//     // Blend towards target color
//     if (this.colorWeight < 1.0) {
//       this.colorWeight = Math.min(this.colorWeight + this.colorBlendRate, 1.0);
//     }

//     // Calculate current color
//     const currentColor = {
//       r: Math.round(
//         this.startColor.r +
//           (this.targetColor.r - this.startColor.r) * this.colorWeight
//       ),
//       g: Math.round(
//         this.startColor.g +
//           (this.targetColor.g - this.startColor.g) * this.colorWeight
//       ),
//       b: Math.round(
//         this.startColor.b +
//           (this.targetColor.b - this.startColor.b) * this.colorWeight
//       ),
//     };

//     const alpha = Math.min(this.colorWeight * 0.9 + 0.1, 1.0); // Ensure some visibility

//     if (drawAsPoints) {
//       ctx.fillStyle = `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, ${alpha})`;
//       // Use pixel-perfect squares for better quality
//       const x = Math.round(this.pos.x);
//       const y = Math.round(this.pos.y);
//       ctx.fillRect(x, y, 2, 2);
//     } else {
//       ctx.fillStyle = `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, ${alpha})`;
//       ctx.beginPath();
//       // Use pixel-aligned positions for crisp circles
//       const x = Math.round(this.pos.x);
//       const y = Math.round(this.pos.y);
//       ctx.arc(x, y, this.particleSize / 2, 0, Math.PI * 2);
//       ctx.fill();
//     }
//   }

//   kill(width: number, height: number) {
//     if (!this.isKilled) {
//       // Set target outside the scene
//       const randomPos = this.generateRandomPos(
//         width / 2,
//         height / 2,
//         (width + height) / 2,
//         width,
//         height
//       );
//       this.target.x = randomPos.x;
//       this.target.y = randomPos.y;

//       // Begin blending color to black
//       this.startColor = {
//         r:
//           this.startColor.r +
//           (this.targetColor.r - this.startColor.r) * this.colorWeight,
//         g:
//           this.startColor.g +
//           (this.targetColor.g - this.startColor.g) * this.colorWeight,
//         b:
//           this.startColor.b +
//           (this.targetColor.b - this.startColor.b) * this.colorWeight,
//       };
//       this.targetColor = { r: 0, g: 0, b: 0 };
//       this.colorWeight = 0;

//       this.isKilled = true;
//     }
//   }

//   private generateRandomPos(
//     x: number,
//     y: number,
//     mag: number,
//     canvasWidth: number = 1000,
//     canvasHeight: number = 500
//   ): Vector2D {
//     const randomX = Math.random() * canvasWidth;
//     const randomY = Math.random() * canvasHeight;

//     const direction = {
//       x: randomX - x,
//       y: randomY - y,
//     };

//     const magnitude = Math.sqrt(
//       direction.x * direction.x + direction.y * direction.y
//     );
//     if (magnitude > 0) {
//       direction.x = (direction.x / magnitude) * mag;
//       direction.y = (direction.y / magnitude) * mag;
//     }

//     return {
//       x: x + direction.x,
//       y: y + direction.y,
//     };
//   }
// }

// interface ParticleTextEffectProps {
//   words?: string[];
//   wordDuration?: number; // Duration in seconds for each word
//   shouldLoop?: boolean; // Whether to loop through words or stop after one cycle
// }

// const DEFAULT_WORDS = [
//   'HELLO',
//   '21st.dev',
//   'ParticleTextEffect',
//   'BY',
//   'KAINXU',
// ];

// export function ParticleTextEffect({
//   words = DEFAULT_WORDS,
//   wordDuration = 3, // Default 3 seconds per word
//   shouldLoop = true, // Default to loop
// }: ParticleTextEffectProps) {
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const animationRef = useRef<number | undefined>(undefined);
//   const particlesRef = useRef<Particle[]>([]);
//   const frameCountRef = useRef(0);
//   const wordIndexRef = useRef(0);
//   const mouseRef = useRef({
//     x: 0,
//     y: 0,
//     isPressed: false,
//     isRightClick: false,
//   });

//   // Optimize for mobile performance
//   const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
//   const pixelSteps = isMobile ? 8 : 6; // Larger steps on mobile for better performance
//   const drawAsPoints = true;

//   // Calculate frame interval based on wordDuration (60fps assumed)
//   const wordChangeInterval = Math.floor(wordDuration * 60);

//   const generateRandomPos = (
//     x: number,
//     y: number,
//     mag: number,
//     canvasWidth: number,
//     canvasHeight: number
//   ): Vector2D => {
//     const randomX = Math.random() * canvasWidth;
//     const randomY = Math.random() * canvasHeight;

//     const direction = {
//       x: randomX - x,
//       y: randomY - y,
//     };

//     const magnitude = Math.sqrt(
//       direction.x * direction.x + direction.y * direction.y
//     );
//     if (magnitude > 0) {
//       direction.x = (direction.x / magnitude) * mag;
//       direction.y = (direction.y / magnitude) * mag;
//     }

//     return {
//       x: x + direction.x,
//       y: y + direction.y,
//     };
//   };

//   const nextWord = (word: string, canvas: HTMLCanvasElement) => {
//     // Get device pixel ratio for consistent calculations
//     const dpr = window.devicePixelRatio || 1;
//     const rect = canvas.getBoundingClientRect();

//     // Create off-screen canvas for text rendering with proper DPR scaling
//     const offscreenCanvas = document.createElement('canvas');
//     offscreenCanvas.width = canvas.width;
//     offscreenCanvas.height = canvas.height;
//     const offscreenCtx = offscreenCanvas.getContext('2d')!;

//     // Scale the offscreen context to match main canvas
//     offscreenCtx.scale(dpr, dpr);

//     // Improve text rendering quality
//     offscreenCtx.imageSmoothingEnabled = true;
//     offscreenCtx.imageSmoothingQuality = 'high';

//     // Draw text with responsive font size (using display dimensions)
//     offscreenCtx.fillStyle = 'white';
//     const fontSize = Math.min(rect.width / 8, rect.height / 4, 120);
//     offscreenCtx.font = `bold ${fontSize}px 'Segoe UI', Arial, sans-serif`;
//     offscreenCtx.textAlign = 'center';
//     offscreenCtx.textBaseline = 'middle';
//     offscreenCtx.fillText(word, rect.width / 2, rect.height / 2);

//     const imageData = offscreenCtx.getImageData(
//       0,
//       0,
//       offscreenCanvas.width,
//       offscreenCanvas.height
//     );
//     const pixels = imageData.data;

//     // Generate new color - ensure each word gets a different vibrant color
//     const newColor = {
//       r: Math.floor(Math.random() * 156) + 100, // 100-255 for vibrant colors
//       g: Math.floor(Math.random() * 156) + 100, // 100-255 for vibrant colors
//       b: Math.floor(Math.random() * 156) + 100, // 100-255 for vibrant colors
//     };

//     const particles = particlesRef.current;
//     let particleIndex = 0;

//     // Collect coordinates
//     const coordsIndexes: number[] = [];
//     for (let i = 0; i < pixels.length; i += pixelSteps * 4) {
//       coordsIndexes.push(i);
//     }

//     // Shuffle coordinates for fluid motion
//     for (let i = coordsIndexes.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [coordsIndexes[i], coordsIndexes[j]] = [
//         coordsIndexes[j],
//         coordsIndexes[i],
//       ];
//     }

//     for (const coordIndex of coordsIndexes) {
//       const pixelIndex = coordIndex;
//       const alpha = pixels[pixelIndex + 3];

//       if (alpha > 0) {
//         const x = ((pixelIndex / 4) % offscreenCanvas.width) / dpr;
//         const y = Math.floor(pixelIndex / 4 / offscreenCanvas.width) / dpr;

//         let particle: Particle;

//         if (particleIndex < particles.length) {
//           particle = particles[particleIndex];
//           particle.isKilled = false;
//           particleIndex++;
//         } else {
//           particle = new Particle();

//           // Start particles closer to target for faster initial formation
//           const targetDistance = Math.min(rect.width, rect.height) / 3;
//           const randomPos = generateRandomPos(
//             x,
//             y,
//             targetDistance,
//             rect.width,
//             rect.height
//           );
//           particle.pos.x = randomPos.x;
//           particle.pos.y = randomPos.y;

//           // Optimize particle settings for mobile
//           particle.maxSpeed = isMobile
//             ? Math.random() * 6 + 4 // Slightly slower for mobile performance
//             : Math.random() * 8 + 6; // Faster movement on desktop
//           particle.maxForce = particle.maxSpeed * 0.08; // Better steering
//           particle.particleSize = isMobile
//             ? Math.random() * 4 + 4 // Smaller particles on mobile
//             : Math.random() * 6 + 6;
//           particle.colorBlendRate = Math.random() * 0.05 + 0.01; // Faster color blending

//           particles.push(particle);
//         }

//         // Set color transition with more visible starting state
//         if (particle.colorWeight === 0) {
//           // New particle - start with a visible color
//           particle.startColor = {
//             r: Math.random() * 100 + 100, // Start with some brightness
//             g: Math.random() * 100 + 100,
//             b: Math.random() * 100 + 100,
//           };
//         } else {
//           particle.startColor = {
//             r:
//               particle.startColor.r +
//               (particle.targetColor.r - particle.startColor.r) *
//                 particle.colorWeight,
//             g:
//               particle.startColor.g +
//               (particle.targetColor.g - particle.startColor.g) *
//                 particle.colorWeight,
//             b:
//               particle.startColor.b +
//               (particle.targetColor.b - particle.startColor.b) *
//                 particle.colorWeight,
//           };
//         }
//         particle.targetColor = newColor;
//         particle.colorWeight = 0;

//         particle.target.x = x;
//         particle.target.y = y;
//       }
//     }

//     // Kill remaining particles
//     for (let i = particleIndex; i < particles.length; i++) {
//       particles[i].kill(rect.width, rect.height);
//     }
//   };

//   const animate = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d')!;
//     const particles = particlesRef.current;
//     const rect = canvas.getBoundingClientRect();

//     // Less aggressive background clearing for better initial visibility
//     if (frameCountRef.current < 60) {
//       // First 1 second - lighter clearing for better visibility
//       ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
//     } else {
//       // Normal motion blur after particles are visible
//       ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
//     }
//     ctx.fillRect(0, 0, rect.width, rect.height);

//     // Update and draw particles
//     for (let i = particles.length - 1; i >= 0; i--) {
//       const particle = particles[i];
//       particle.move();
//       particle.draw(ctx, drawAsPoints);

//       // Remove dead particles that are out of bounds
//       if (particle.isKilled) {
//         if (
//           particle.pos.x < 0 ||
//           particle.pos.x > rect.width ||
//           particle.pos.y < 0 ||
//           particle.pos.y > rect.height
//         ) {
//           particles.splice(i, 1);
//         }
//       }
//     }

//     // Handle mouse interaction
//     if (mouseRef.current.isPressed && mouseRef.current.isRightClick) {
//       particles.forEach(particle => {
//         const distance = Math.sqrt(
//           Math.pow(particle.pos.x - mouseRef.current.x, 2) +
//             Math.pow(particle.pos.y - mouseRef.current.y, 2)
//         );
//         if (distance < 50) {
//           particle.kill(rect.width, rect.height);
//         }
//       });
//     }

//     // Word cycling logic - only advance if we haven't completed the cycle
//     frameCountRef.current++;

//     if (
//       frameCountRef.current % wordChangeInterval === 0 &&
//       frameCountRef.current > 0
//     ) {
//       // Only advance to next word if we haven't shown all words yet
//       if (!shouldLoop && wordIndexRef.current < words.length - 1) {
//         // Move to next word in sequence
//         wordIndexRef.current++;
//         nextWord(words[wordIndexRef.current], canvas);
//       } else if (shouldLoop) {
//         // Original looping behavior for other use cases
//         wordIndexRef.current = (wordIndexRef.current + 1) % words.length;
//         nextWord(words[wordIndexRef.current], canvas);
//       }
//       // If shouldLoop is false and we've shown all words, stop advancing
//     }

//     animationRef.current = requestAnimationFrame(animate);
//   };

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     // Get device pixel ratio for high-DPI displays
//     const dpr = window.devicePixelRatio || 1;
//     const rect = canvas.getBoundingClientRect();

//     // Set actual canvas size in memory (scaled by device pixel ratio)
//     canvas.width = rect.width * dpr;
//     canvas.height = rect.height * dpr;

//     // Set display size (CSS pixels)
//     canvas.style.width = rect.width + 'px';
//     canvas.style.height = rect.height + 'px';

//     // Scale the drawing context to match device pixel ratio
//     const ctx = canvas.getContext('2d')!;
//     ctx.scale(dpr, dpr);

//     // Improve text and shape rendering quality
//     ctx.imageSmoothingEnabled = true;
//     ctx.imageSmoothingQuality = 'high';

//     // Clear canvas with black background initially
//     ctx.fillStyle = 'black';
//     ctx.fillRect(0, 0, rect.width, rect.height);

//     // Initialize with first word immediately
//     setTimeout(() => {
//       nextWord(words[0], canvas);
//       // Start animation
//       animate();
//     }, 100); // Small delay to ensure canvas is ready

//     // Mouse event handlers
//     const handleMouseDown = (e: MouseEvent) => {
//       mouseRef.current.isPressed = true;
//       mouseRef.current.isRightClick = e.button === 2;
//       const rect = canvas.getBoundingClientRect();
//       mouseRef.current.x = e.clientX - rect.left;
//       mouseRef.current.y = e.clientY - rect.top;
//     };

//     const handleMouseUp = () => {
//       mouseRef.current.isPressed = false;
//       mouseRef.current.isRightClick = false;
//     };

//     const handleMouseMove = (e: MouseEvent) => {
//       const rect = canvas.getBoundingClientRect();
//       mouseRef.current.x = e.clientX - rect.left;
//       mouseRef.current.y = e.clientY - rect.top;
//     };

//     const handleContextMenu = (e: MouseEvent) => {
//       e.preventDefault();
//     };

//     const handleResize = () => {
//       const dpr = window.devicePixelRatio || 1;
//       const rect = canvas.getBoundingClientRect();

//       // Set actual canvas size in memory (scaled by device pixel ratio)
//       canvas.width = rect.width * dpr;
//       canvas.height = rect.height * dpr;

//       // Set display size (CSS pixels)
//       canvas.style.width = rect.width + 'px';
//       canvas.style.height = rect.height + 'px';

//       // Scale the drawing context to match device pixel ratio
//       const ctx = canvas.getContext('2d')!;
//       ctx.scale(dpr, dpr);

//       // Improve text and shape rendering quality
//       ctx.imageSmoothingEnabled = true;
//       ctx.imageSmoothingQuality = 'high';
//     };

//     canvas.addEventListener('mousedown', handleMouseDown);
//     canvas.addEventListener('mouseup', handleMouseUp);
//     canvas.addEventListener('mousemove', handleMouseMove);
//     canvas.addEventListener('contextmenu', handleContextMenu);
//     window.addEventListener('resize', handleResize);

//     return () => {
//       if (animationRef.current !== undefined) {
//         cancelAnimationFrame(animationRef.current);
//       }
//       canvas.removeEventListener('mousedown', handleMouseDown);
//       canvas.removeEventListener('mouseup', handleMouseUp);
//       canvas.removeEventListener('mousemove', handleMouseMove);
//       canvas.removeEventListener('contextmenu', handleContextMenu);
//       window.removeEventListener('resize', handleResize);
//     };
//   }, [words, wordDuration, shouldLoop]); // eslint-disable-line react-hooks/exhaustive-deps

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-black">
//       <canvas
//         ref={canvasRef}
//         className="w-full h-full"
//         style={{
//           maxWidth: '100vw',
//           maxHeight: '100vh',
//           imageRendering: 'pixelated',
//         }}
//       />
//     </div>
//   );
// }

// Placeholder export to maintain module structure
export function ParticleTextEffect() {
  return null;
}
