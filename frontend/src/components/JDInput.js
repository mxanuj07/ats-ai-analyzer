import React from 'react';
import { cn } from '../utils/cn';

export function JDInput({ value, onChange }) {
  const maxLength = 5000;

  return (
    <div className="w-full bg-dark-800 border border-dark-700 rounded-xl overflow-hidden shadow-2xl flex flex-col h-full min-h-[400px]">
      
      {/* Mac Header */}
      <div className="flex items-center px-4 py-3 border-b border-dark-700 bg-dark-900/40">
        <div className="flex space-x-2 w-16">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-1 text-center text-xs text-gray-500 font-mono tracking-wider">
          job_description.txt
        </div>
        <div className="w-16"></div> {/* Spacer */}
      </div>

      <div className="flex-1 p-6 flex flex-col relative group">
        <h3 className="text-xs uppercase font-mono tracking-widest text-gray-400 mb-4">Job Description</h3>
        
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
          placeholder="Paste the full job description here...&#10;&#10;We are looking for a Software Engineer with experience in React, Node.js, Python..."
          className="flex-1 w-full bg-transparent text-gray-300 font-mono text-sm placeholder-gray-600 resize-none outline-none custom-scrollbar min-h-[250px]"
          spellCheck="false"
        />

        <div className="absolute bottom-4 right-4 text-xs font-mono">
          <span className={cn(
            value.length > maxLength * 0.9 ? "text-accent-yellow" : "text-gray-500",
            value.length === maxLength && "text-accent-red"
          )}>
            {value.length}
          </span>
          <span className="text-gray-600"> / {maxLength}</span>
        </div>
      </div>
    </div>
  );
}
