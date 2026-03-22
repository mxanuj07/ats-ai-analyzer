import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function ScoreCircle({ score }) {
  const [currentScore, setCurrentScore] = useState(0);
  
  // Animation for the score number
  useEffect(() => {
    let start = 0;
    const end = parseInt(score, 10);
    if (start === end) return;

    let totalDuration = 1500;
    let incrementTime = (totalDuration / end);
    
    let timer = setInterval(() => {
      start += 1;
      setCurrentScore(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [score]);

  // Determine color based on score
  const getColor = (s) => {
    if (s >= 80) return '#10b981'; // Green
    if (s >= 50) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  const color = getColor(score);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-40 h-40">
      {/* Background circle */}
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          className="text-dark-700"
        />
        {/* Animated progress circle */}
        <motion.circle
          cx="80"
          cy="80"
          r={radius}
          stroke={color}
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
          className="drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]"
          style={{ filter: `drop-shadow(0 0 10px ${color}80)` }} // glow effect
        />
      </svg>
      {/* Score text */}
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold tracking-tight" style={{ color }}>
          {currentScore}%
        </span>
        <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1">Match</span>
      </div>
    </div>
  );
}
