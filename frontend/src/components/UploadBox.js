import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, X } from 'lucide-react';
import { cn } from '../utils/cn';

export function UploadBox({ file, onFileSelect, onClearFile }) {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave" || e.type === "drop") {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (validTypes.includes(selectedFile.type) || selectedFile.name.endsWith('.pdf') || selectedFile.name.endsWith('.docx') || selectedFile.name.endsWith('.txt')) {
      onFileSelect(selectedFile);
    } else {
      alert("Please upload a valid PDF, DOCX, or TXT file.");
    }
  };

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
          resume_upload.txt
        </div>
        <div className="w-16"></div> {/* Spacer for centering */}
      </div>

      <div className="flex-1 p-6 flex flex-col">
        <h3 className="text-xs uppercase font-mono tracking-widest text-gray-400 mb-4">Resume File</h3>
        
        {!file ? (
          <label
            className={cn(
              "flex-1 flex flex-col items-center justify-center rounded-xl cursor-pointer transition-all duration-200 border-2 border-dashed",
              isDragActive ? "border-primary bg-primary/5" : "border-primary/50 hover:bg-dark-700/30"
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              <div className="w-12 h-14 bg-dark-600 rounded flex items-center justify-center mb-6 shadow-lg border border-dark-500 relative">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-r-[10px] border-r-dark-800 absolute top-0 right-0"></div>
                <FileText className="w-6 h-6 text-gray-300" />
              </div>
              
              <h4 className="text-lg font-bold text-white mb-2">Drop your resume here</h4>
              <p className="text-xs font-mono text-gray-500">PDF, DOCX, or TXT - Max 5MB</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept=".pdf,.docx,.txt" 
              onChange={handleChange}
            />
          </label>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full bg-dark-900/50 rounded-xl p-6 border border-primary/20 flex flex-col items-center text-center"
            >
              <div className="w-16 h-20 bg-primary/20 rounded flex items-center justify-center mb-4 border border-primary/50">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <p className="text-sm font-bold text-white mb-1 truncate max-w-[200px]">{file.name}</p>
              <p className="text-xs font-mono text-gray-400 mb-6">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              
              <button 
                onClick={(e) => { e.preventDefault(); onClearFile(); }}
                className="flex items-center space-x-2 px-4 py-2 border border-dark-600 rounded-md hover:bg-dark-700 hover:text-white text-gray-400 text-xs font-mono transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Remove File</span>
              </button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
