import React from 'react';
import { motion } from 'framer-motion';
import { Target, AlertCircle, CheckCircle2, Lightbulb, Zap } from 'lucide-react';
import { ScoreCircle } from './ScoreCircle';

// Simple X icon fallback
function X(props) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}

export function ResultCard({ results }) {
  if (!results) return null;

  const score = results.match_score || 0;
  const missing_skills = results.missing_skills || []; 
  const suggestions = results.feedback || [];
  const message = results.message || "Analysis complete";

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-6xl mx-auto mt-10 mb-24"
    >
      {/* Dashboard Header */}
      <div className="flex items-center space-x-3 mb-6 px-2">
        <Zap className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">
          Analysis Dashboard
        </h2>
        <span className="text-sm font-mono text-gray-500 ml-auto hidden md:block border border-dark-700 bg-dark-800 px-3 py-1 rounded-full">
          {message}
        </span>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Box 1: Score */}
        <motion.div variants={cardVariants} className="col-span-1 bg-dark-800/80 backdrop-blur-md border border-dark-700 rounded-3xl p-8 relative overflow-hidden shadow-2xl flex flex-col items-center justify-center text-center">
          {/* Subtle glow behind score */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
          
          <h3 className="text-lg font-display font-semibold text-gray-200 mb-8 flex items-center z-10">
            <Target className="w-5 h-5 mr-2 text-primary" />
            ATS Match Score
          </h3>
          
          <div className="z-10 mb-6">
            <ScoreCircle score={score || 0} />
          </div>

          <p className="z-10 text-sm text-gray-400 font-medium">
            {score >= 80 
              ? "Excellent! Highly optimized." 
              : score >= 50 
              ? "Good start. Needs missing keywords."
              : "Sub-optimal. Major revisions required."}
          </p>
        </motion.div>

        {/* Box 2: Skill Gaps */}
        <motion.div variants={cardVariants} className="col-span-1 bg-dark-800/80 backdrop-blur-md border border-dark-700 rounded-3xl p-8 shadow-2xl flex flex-col">
          <h3 className="text-lg font-display font-semibold text-gray-200 mb-6 flex items-center border-b border-white/5 pb-4">
            <AlertCircle className="w-5 h-5 mr-2 text-accent-red" />
            Skill Gaps
          </h3>
          
          <div className="flex-1">
            {missing_skills.length > 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-gray-400 mb-4">You are missing these critical keywords identified in the job description:</p>
                <div className="flex flex-wrap gap-2">
                  {missing_skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-xs font-mono text-red-400 flex items-center"
                    >
                      <X className="w-3 h-3 mr-1.5" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-3 py-8">
                <CheckCircle2 className="w-10 h-10 text-accent-green/50" />
                <p className="text-sm text-center">No critical skill gaps detected. Great job!</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Box 3: Suggestions & Feedback */}
        <motion.div variants={cardVariants} className="col-span-1 bg-dark-800/80 backdrop-blur-md border border-dark-700 rounded-3xl p-8 shadow-2xl flex flex-col">
          <h3 className="text-lg font-display font-semibold text-gray-200 mb-6 flex items-center border-b border-white/5 pb-4">
            <Lightbulb className="w-5 h-5 mr-2 text-primary" />
            AI Suggestions
          </h3>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 max-h-[300px]">
             {suggestions.length > 0 ? (
                <ul className="space-y-4">
                  {suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start bg-dark-900/50 p-4 rounded-xl border border-white/5 group hover:border-primary/30 transition-colors">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-sm text-gray-300 leading-relaxed font-sans">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500 italic text-center py-8">No specific feedback provided.</p>
              )}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
