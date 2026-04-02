"use client";

import { useRef, useEffect, useState } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";

interface CanvasHeroProps {
  progress: MotionValue<number>;
}

export default function CanvasHero({ progress }: CanvasHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 240;

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      // Re-render the current frame on resize to keep it centered and scaled
      const currentProgress = progress.get();
      let frameIndex = Math.floor(currentProgress * (frameCount - 1));
      frameIndex = Math.max(0, Math.min(frameCount - 1, frameIndex));
      if (images[frameIndex]) {
        requestAnimationFrame(() => renderFrame(images[frameIndex]));
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, progress]);

  // Preload frames
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    // Preload loop
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, '0');
      img.src = `/cazo_logos/ezgif-frame-${frameNumber}.jpg`;
      loadedImages.push(img);
    }
    setImages(loadedImages);

    // Eagerly draw the very first frame to avoid white flashes
    const firstImg = new Image();
    firstImg.src = `/cazo_logos/ezgif-frame-001.jpg`;
    firstImg.onload = () => {
      if (progress.get() === 0) {
        requestAnimationFrame(() => renderFrame(firstImg));
      }
    };
  }, [progress]);

  const renderFrame = (img: HTMLImageElement | undefined) => {
    if (!canvasRef.current || !img) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false }); // alpha false optimizes performance
    if (!ctx) return;

    // Set real canvas dimensions based on CSS dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;

    // Using "cover" logic so the image fills the screen
    const canvasRatio = cw / ch;
    const imgRatio = iw / ih;

    let renderWidth = cw;
    let renderHeight = ch;

    if (canvasRatio > imgRatio) {
      renderWidth = cw;
      renderHeight = cw / imgRatio;
    } else {
      renderWidth = ch * imgRatio;
      renderHeight = ch;
    }

    // Apply scale 1.05 to hide any edge compression artifacts
    const scaleFactor = 1.05;
    const finalWidth = renderWidth * scaleFactor;
    const finalHeight = renderHeight * scaleFactor;

    const offsetX = (cw - finalWidth) / 2;
    const offsetY = (ch - finalHeight) / 2;

    // Paint background #000000
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, cw, ch);

    // Draw the image
    ctx.drawImage(img, offsetX, offsetY, finalWidth, finalHeight);
  };

  useMotionValueEvent(progress, "change", (latest) => {
    // Map progress 0-1 to frame indices 0-239
    let frameIndex = Math.floor(latest * (frameCount - 1));
    frameIndex = Math.max(0, Math.min(frameCount - 1, frameIndex));
    
    if (images[frameIndex] && images[frameIndex].complete) {
      requestAnimationFrame(() => renderFrame(images[frameIndex]));
    }
  });

  return (
    <canvas 
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none" 
      style={{ zIndex: 0 }}
    />
  );
}
