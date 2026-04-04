"use client";

import { useEffect, useRef, useCallback } from "react";
import { MotionValue, useMotionValueEvent, useSpring } from "framer-motion";

interface ZondaScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
  onLoadProgress?: (progress: number) => void;
}

export default function ZondaScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
  onLoadProgress,
}: ZondaScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const loadedCount = useRef(0);
  const lastDrawnFrame = useRef<number>(-1);
  const initialDrawDone = useRef(false);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.3,
    restDelta: 0.0001,
  });

  const renderFrame = useCallback(
    (
      image: HTMLImageElement,
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number
    ) => {
      ctx.fillStyle = "#e8e8e8";
      ctx.fillRect(0, 0, width, height);
      if (!image.naturalWidth || !image.naturalHeight) return;

      const imgRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = width / height;
      const scale = 0.88;

      let dw: number, dh: number;
      if (imgRatio > canvasRatio) {
        dh = height * scale;
        dw = dh * imgRatio;
      } else {
        dw = width * scale;
        dh = dw / imgRatio;
      }

      const ox = (width - dw) / 2 + width * 0.12;
      const oy = (height - dh) / 2;
      ctx.drawImage(image, ox, oy, dw, dh);
    },
    []
  );

  const getFrameIndex = useCallback(
    (progress: number): number => {
      const p = Math.max(0, Math.min(1, progress));
      return Math.min(totalFrames - 1, Math.floor(p * totalFrames));
    },
    [totalFrames]
  );

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
  }, []);

  // Progressive loading: batch 1 (first 15) → batch 2 (rest)
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(totalFrames);
    const loaded: boolean[] = new Array(totalFrames).fill(false);
    loadedRef.current = loaded;
    loadedCount.current = 0;

    const loadImage = (i: number) => {
      const img = new Image();
      const fileNum = i + 2;
      img.src = `${imageFolderPath}/${fileNum.toString().padStart(3, "0")}.webp`;

      img.onload = () => {
        loaded[i] = true;
        loadedCount.current++;

        // Report progress
        const pct = (loadedCount.current / totalFrames) * 100;
        onLoadProgress?.(pct);

        // Draw first frame immediately
        if (i === 0 && !initialDrawDone.current) {
          initialDrawDone.current = true;
          setupCanvas();
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (canvas && ctx) {
            const dpr = window.devicePixelRatio || 1;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            renderFrame(img, ctx, canvas.clientWidth, canvas.clientHeight);
            lastDrawnFrame.current = 0;
          }
        }
      };

      images[i] = img;
    };

    // Batch 1: First 15 frames eagerly (hero viewport)
    for (let i = 0; i < Math.min(15, totalFrames); i++) loadImage(i);

    // Batch 2: Remaining after first batch gets a head start
    const t = setTimeout(() => {
      for (let i = 15; i < totalFrames; i++) loadImage(i);
    }, 100);

    imagesRef.current = images;
    return () => clearTimeout(t);
  }, [totalFrames, imageFolderPath, renderFrame, setupCanvas, onLoadProgress]);

  useEffect(() => {
    const handleResize = () => {
      setupCanvas();
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const idx = getFrameIndex(smoothProgress.get());
      const img = imagesRef.current[idx];
      if (img?.complete && img.naturalWidth > 0) {
        renderFrame(img, ctx, canvas.clientWidth, canvas.clientHeight);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setupCanvas, getFrameIndex, renderFrame, smoothProgress]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx || imagesRef.current.length === 0) return;

    const frameIndex = getFrameIndex(latest);
    if (frameIndex === lastDrawnFrame.current) return;

    const image = imagesRef.current[frameIndex];
    if (image?.complete && image.naturalWidth > 0) {
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(image, ctx, canvas.clientWidth, canvas.clientHeight);
      lastDrawnFrame.current = frameIndex;
    }
  });

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}
