import React, { useState } from 'react';
import { motion } from 'framer-motion';

const tags = [
  "⚡ Real-time ATS Scoring", 
  "💬 AI Bullet Rewriter", 
  "🎯 Keyword Gap Analysis", 
  "📊 Skills Heatmap", 
  "💡 Priority Suggestions", 
  "📄 Section Audit"
];

export function HeroSection({
  analysisMode,
  setAnalysisMode,
  jobLevel,
  setJobLevel
}) {
  return (
    <div className="flex flex-col pt-20 pb-12 relative z-10 w-full max-w-6xl mx-auto">
      
      {/* Top Left-Aligned Content Area */}
      <div className="max-w-4xl text-left mb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-px w-12 bg-primary"></div>
            <span className="text-primary font-mono text-xs tracking-[0.2em] font-bold uppercase">
              Welcome to the future of hiring
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl leading-[1.1] tracking-tight mb-8 font-black font-display text-white">
            <div className="block pb-2">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-primary drop-shadow-[0_0_20px_rgba(168,85,247,0.3)]">HireSense AI</span>
            </div>
            <div className="block font-serif italic text-gray-300 font-normal tracking-wide text-4xl md:text-6xl mt-2">
              – Smart Resume Intelligence Platform
            </div>
          </h1>
          
          <p className="text-gray-400 max-w-xl text-base md:text-lg leading-relaxed mb-10">
            Analyze resumes, detect skill gaps, and get AI-powered career insights.
          </p>

          {/* Tags Row */}
          <motion.div 
            className="flex flex-wrap gap-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08, delayChildren: 0.2 }
              }
            }}
          >
            {tags.map((tag, i) => (
              <motion.span 
                key={i} 
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: { opacity: 1, x: 0 }
                }}
                whileHover={{ scale: 1.05, borderColor: '#00f5ff', color: '#fff' }}
                className="px-4 py-2 rounded-full border border-dark-700 bg-dark-900/50 text-xs font-mono text-gray-500 cursor-default transition-colors duration-300"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Toggles Bar (Spans across below Hero, above Grid) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="w-full bg-dark-800/80 border border-dark-700 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl backdrop-blur-sm self-center px-4 md:px-8 mt-4 mb-4"
      >
        <div className="flex items-center space-x-6 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
          <span className="text-sm text-gray-500 font-mono shrink-0">Analysis Mode:</span>
          <div className="flex space-x-2 shrink-0">
            {['Full Analysis', 'Quick Scan', 'AI Rewrite'].map((mode) => (
              <button 
                key={mode}
                onClick={() => setAnalysisMode(mode)}
                className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold transition-all decoration-none ${
                  analysisMode === mode 
                  ? "bg-primary text-black" 
                  : "border border-dark-600 text-gray-400 hover:text-gray-200 bg-dark-900/50"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-6 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
          <span className="text-sm text-gray-500 font-mono shrink-0">Job Level:</span>
          <div className="flex space-x-2 shrink-0">
            {['Fresher', 'Junior', 'Senior'].map((level) => (
              <button 
                key={level}
                onClick={() => setJobLevel(level)}
                className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold transition-all decoration-none ${
                  jobLevel === level 
                  ? "bg-primary text-black" 
                  : "border border-dark-600 text-gray-400 hover:text-gray-200 bg-dark-900/50"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
      
    </div>
  );
}
