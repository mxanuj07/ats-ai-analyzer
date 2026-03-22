import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';

export function AnalyzeButton({ onClick, isLoading, disabled }) {
  return (
    <div className="flex justify-center w-full my-4 relative z-10">
      <motion.button
        whileHover={!disabled && !isLoading ? { scale: 1.02, y: -2 } : {}}
        whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
        onClick={onClick}
        disabled={disabled || isLoading}
        className={cn(
          "relative group px-12 py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-3 transition-all duration-300",
          disabled || isLoading 
            ? "bg-dark-700 text-gray-500 cursor-not-allowed border border-dark-600" 
            : "bg-primary text-black shadow-[0_0_30px_-5px_var(--tw-shadow-color)] shadow-primary/40 hover:shadow-primary/60"
        )}
      >
        <div className="relative flex items-center space-x-2 z-10">
          {isLoading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin text-black" />
              <span>Analyzing with AI...</span>
            </>
          ) : (
            <>
              <Sparkles className={cn("w-6 h-6", disabled ? "text-gray-500" : "text-black")} />
              <span>Analyze Resume</span>
            </>
          )}
        </div>
      </motion.button>
    </div>
  );
}
