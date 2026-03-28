"use client";

import { useEffect, useRef, useCallback } from "react";
import { MotionValue, useMotionValueEvent, useSpring } from "framer-motion";

interface ZondaScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export default function ZondaScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
}: ZondaScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number>(0);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 80,
    restDelta: 0.0005,
  });

  // Draw logic — car positioned to the RIGHT, slightly zoomed out
  const renderFrame = useCallback(
    (
      image: HTMLImageElement,
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number
    ) => {
      // Light studio background matching the image edges
      ctx.fillStyle = "#e8e8e8";
      ctx.fillRect(0, 0, width, height);

      if (!image.width || !image.height) return;

      const imgRatio = image.width / image.height;
      const canvasRatio = width / height;

      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      // Slightly zoomed out, positioned to the right
      const scale = 0.85;

      if (imgRatio > canvasRatio) {
        // Match height, let width overflow
        drawHeight = height * scale;
        drawWidth = drawHeight * imgRatio;
        // Push car to the right: offset by 15% of viewport width
        offsetX = width * 0.15;
        offsetY = (height - drawHeight) / 2;
      } else {
        drawWidth = width * scale;
        drawHeight = drawWidth / imgRatio;
        offsetX = width * 0.15;
        offsetY = (height - drawHeight) / 2;
      }

      ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
    },
    []
  );

  // Preload all images
  useEffect(() => {
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `${imageFolderPath}/ezgif-frame-${i
        .toString()
        .padStart(3, "0")}.jpg`;

      if (i === 1) {
        img.onload = () => {
          window.dispatchEvent(new Event("resize"));
        };
      }

      images.push(img);
    }

    imagesRef.current = images;
  }, [totalFrames, imageFolderPath]);

  // Canvas sizing & DPI
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const idx = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(smoothProgress.get() * (totalFrames - 1)))
      );

      if (imagesRef.current[idx]?.complete) {
        renderFrame(imagesRef.current[idx], ctx, w, h);
      }
    };

    window.addEventListener("resize", handleResize);
    setTimeout(handleResize, 50);
    return () => window.removeEventListener("resize", handleResize);
  }, [smoothProgress, totalFrames, renderFrame]);

  // Scroll-driven frame rendering
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || imagesRef.current.length === 0) return;

      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(latest * (totalFrames - 1)))
      );

      const image = imagesRef.current[frameIndex];
      if (image?.complete) {
        const dpr = window.devicePixelRatio || 1;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderFrame(image, ctx, canvas.clientWidth, canvas.clientHeight);
      }
    });
  });

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}
