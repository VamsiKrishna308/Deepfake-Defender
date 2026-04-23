import React, { useState, useRef } from 'react';
import { Upload, Layers, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BatchAnalysis = () => {
  const [files, setFiles] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState({});
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
      setResults({});
    }
  };

  const runBatchAnalysis = () => {
    if (files.length === 0) return;
    setIsAnalyzing(true);
    setResults({});

    // Simulate batch processing incrementally
    let processed = 0;
    
    files.forEach((file, index) => {
      setTimeout(() => {
        const isFake = Math.random() > 0.5;
        setResults(prev => ({
          ...prev,
          [file.name]: {
            status: isFake ? 'FAKE' : 'REAL',
            confidence: (0.7 + Math.random() * 0.29).toFixed(2),
            url: URL.createObjectURL(file)
          }
        }));
        
        processed += 1;
        if (processed === files.length) {
          setIsAnalyzing(false);
        }
      }, 1000 * (index + 1));
    });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-white mb-4">Batch Image Analysis</h1>
        <p className="text-gray-400">Upload multiple images simultaneously for high-throughput deepfake scanning.</p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl mb-8">
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-700 hover:border-gray-500 rounded-xl p-12 text-center cursor-pointer transition-colors bg-gray-800/20 hover:bg-gray-800/40"
        >
          <input
            type="file"
            multiple
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
          />
          <Layers className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <p className="text-lg text-gray-300 font-medium">Click to select multiple images</p>
          <p className="text-sm text-gray-500 mt-2">JPG, PNG up to 10MB each</p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-white">Selected Files ({files.length})</h2>
            <button
              onClick={runBatchAnalysis}
              disabled={isAnalyzing}
              className={`px-6 py-2 rounded-lg font-semibold flex items-center gap-2 ${
                isAnalyzing 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
              }`}
            >
              {isAnalyzing ? <><Loader2 className="w-4 h-4 animate-spin"/> Processing...</> : 'Run Batch Analysis'}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {files.map((file) => {
              const res = results[file.name];
              const previewUrl = res ? res.url : URL.createObjectURL(file);
              return (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={file.name} 
                  className={`border rounded-xl overflow-hidden relative ${
                    res ? (res.status === 'FAKE' ? 'border-red-500' : 'border-green-500') : 'border-gray-700'
                  }`}
                >
                  <img src={previewUrl} alt="preview" className="w-full h-32 object-cover opacity-80" />
                  
                  {isAnalyzing && !res && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                    </div>
                  )}

                  {res && (
                    <div className={`absolute top-0 right-0 m-2 p-1 rounded bg-black/80 backdrop-blur-sm border ${
                      res.status === 'FAKE' ? 'border-red-500 text-red-500' : 'border-green-500 text-green-500'
                    }`}>
                      {res.status === 'FAKE' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-2">
                    <p className="text-xs text-gray-300 truncate">{file.name}</p>
                    {res && (
                      <p className={`text-xs font-mono mt-1 ${res.status === 'FAKE' ? 'text-red-400' : 'text-green-400'}`}>
                        Score: {(res.confidence * 100).toFixed(1)}%
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchAnalysis;
