import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { UploadBox } from './components/UploadBox';
import { JDInput } from './components/JDInput';
import { AnalyzeButton } from './components/AnalyzeButton';
import { ResultCard } from './components/ResultCard';

export default function App() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState('');
  const [analysisMode, setAnalysisMode] = useState('AI Rewrite');
  const [jobLevel, setJobLevel] = useState('Senior');

  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  
  const cursorRef = useRef(null);

  // Advanced Custom Cursor Glow Effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        requestAnimationFrame(() => {
          cursorRef.current.style.left = `${e.clientX}px`;
          cursorRef.current.style.top = `${e.clientY}px`;
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleAnalyze = async () => {
    if (!file && !jdText.trim()) return;

    setIsLoading(true);
    setError('');
    setResults(null);

    try {
      const formData = new FormData();
      if (file) formData.append('resume', file);
      formData.append('jd', jdText);
      formData.append('analysis_mode', analysisMode);
      formData.append('job_level', jobLevel);

      const response = await axios.post('http://127.0.0.1:8000/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResults(response.data);
    } catch (err) {
      console.error("API Error:", err);
      setError(
        err.response?.data?.message || 
        "Failed to connect to the analysis engine. Please ensure the backend is running."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen relative overflow-hidden px-4 md:px-12 pb-24 bg-dark-900 text-gray-100 selection:bg-primary selection:text-black"
    >
      {/* Navbar */}
      <nav className="w-full max-w-7xl mx-auto pt-8 pb-4 flex items-center justify-between z-50 relative">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-black tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500 font-display drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]">
            HireSense AI <span className="text-xl inline-block ml-1">🚀</span>
          </span>
        </div>
      </nav>

      {/* The trailing mouse glow effect */}
      <div ref={cursorRef} className="cursor-glow hidden md:block" />

      {/* Background neon glow */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none z-0" />

      <HeroSection 
        analysisMode={analysisMode}
        setAnalysisMode={setAnalysisMode}
        jobLevel={jobLevel}
        setJobLevel={setJobLevel}
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Editor Grid: Side-by-Side Windows */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <UploadBox 
            file={file} 
            onFileSelect={setFile} 
            onClearFile={() => {
              setFile(null);
              setResults(null);
            }} 
          />
          
          <JDInput 
            value={jdText} 
            onChange={setJdText} 
          />
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm w-full text-center">
            {error}
          </div>
        )}

        <AnalyzeButton 
          onClick={handleAnalyze} 
          isLoading={isLoading} 
          disabled={!file && !jdText.trim()} 
        />

        {results && <ResultCard results={results} />}
      </div>
    </motion.main>
  );
}