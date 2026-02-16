"use client";

import { useEffect, useState } from "react";
import { LOADER_DURATION_MS, LOADER_TICK_MS } from "@/lib/quiz/constants";
import { colors } from "@/lib/theme/colors";

interface CircularProgressProps {
  duration?: number;
  onComplete?: () => void;
}

export default function CircularProgress({
  duration = LOADER_DURATION_MS,
  onComplete,
}: CircularProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        onComplete?.();
      }
    }, LOADER_TICK_MS);

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  const size = 260;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="-rotate-90"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="progressGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor={colors.loaderFillStart} />
              <stop offset="50%" stopColor={colors.loaderFillMid} />
              <stop offset="100%" stopColor={colors.accent} />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colors.loaderTrack}
            strokeWidth={strokeWidth}
            fill="none"
            opacity={0.6}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#progressGradient)"
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-100 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white text-[64px] font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
