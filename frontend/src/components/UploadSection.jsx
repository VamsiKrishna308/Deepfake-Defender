import React, { useState, useRef, useEffect } from 'react';
import { Upload, FileVideo, FileImage, AlertCircle, CheckCircle2, Loader2, Download, Shield, Activity, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const UploadSection = ({ mode = "mixed" }) => {
  const [file, setFile] = useState(null);
  const [mediaUrl, setMediaUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    };
  }, [mediaUrl]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const selectedFile = e.dataTransfer.files[0];
      setFile(selectedFile);
      if (mediaUrl) URL.revokeObjectURL(mediaUrl);
      setMediaUrl(URL.createObjectURL(selectedFile));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      if (mediaUrl) URL.revokeObjectURL(mediaUrl);
      setMediaUrl(URL.createObjectURL(selectedFile));
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setResult(null);
    
    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const response = await axios.post("http://localhost:8000/api/detect", formData);
      setResult(response.data);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Analysis failed. Please make sure the Python backend is running.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-white mb-4">
          {mode === 'image' ? 'Single Image Analysis' : mode === 'video' ? 'Video Analysis' : 'Analyze Media'}
        </h1>
        <p className="text-gray-400">
          {mode === 'image' 
            ? 'Upload an image to detect deepfakes using our advanced CNN + ViT model.'
            : mode === 'video'
            ? 'Upload a video to analyze temporal frame inconsistencies using our ViT stream processing.'
            : 'Upload an image or video to detect deepfakes using our advanced CNN + ViT model.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
              isDragging ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 hover:border-gray-600 hover:bg-gray-800/50'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept={mode === 'image' ? "image/*" : mode === 'video' ? "video/*" : "video/*,image/*"}
            />
            
            {file ? (
              <div className="flex flex-col items-center gap-4">
                {file.type.startsWith('video/') ? (
                  <FileVideo className="w-16 h-16 text-blue-400" />
                ) : (
                  <FileImage className="w-16 h-16 text-blue-400" />
                )}
                <div className="text-sm">
                  <p className="text-gray-200 font-medium truncate max-w-[200px]">{file.name}</p>
                  <p className="text-gray-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
                <button
                  onClick={() => {
                    setFile(null);
                    setMediaUrl(null);
                    setResult(null);
                  }}
                  className="text-red-400 hover:text-red-300 text-sm font-medium mt-2"
                >
                  Remove file
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <p className="text-gray-200 font-medium mb-1">Click to upload or drag and drop</p>
                  <p className="text-gray-500 text-sm">
                    {mode === 'image' ? 'JPG, PNG (Max 50MB)' : mode === 'video' ? 'MP4, AVI (Max 500MB)' : 'MP4, AVI, JPG, PNG (Max 50MB)'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!file || isAnalyzing}
            className={`w-full mt-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
              !file || isAnalyzing 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/25'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Media...
              </>
            ) : (
              'Run Deepfake Analysis'
            )}
          </button>
        </div>

        {/* Results Area */}
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl relative overflow-hidden"
            >
              {/* Decorative background glow */}
              <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 ${
                result.prediction.result === 'FAKE' ? 'bg-red-500' : 'bg-green-500'
              }`} />

              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-400 uppercase tracking-wider text-sm mb-1">Analysis Result</h3>
                  <div className="flex items-center gap-3">
                    {result.prediction.result === 'FAKE' ? (
                      <>
                        <AlertCircle className="w-8 h-8 text-red-500" />
                        <span className="text-4xl font-black text-red-500 tracking-tight">DEEPFAKE DETECTED</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                        <span className="text-4xl font-black text-green-500 tracking-tight">REAL MEDIA</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Confidence Score</span>
                    <span className="text-white font-mono">{(result.prediction.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.prediction.confidence * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-3 rounded-full ${
                        result.prediction.result === 'FAKE' ? 'bg-red-500' : 'bg-green-500'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <span className="text-xs text-gray-500 block mb-1">Face Tampering</span>
                    <span className="text-lg text-gray-200 font-semibold font-mono">
                      {(result.prediction.details.face_tampering_score * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <span className="text-xs text-gray-500 block mb-1">Artifacts Found</span>
                    <span className="text-lg text-gray-200 font-semibold font-mono">
                      {result.prediction.details.artifacts_detected}
                    </span>
                  </div>
                </div>

                {/* Face Detection Badge */}
                {result.prediction.details.face_detection && (
                  <div className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border mb-3 ${
                    result.prediction.details.face_detection.detected
                      ? 'bg-green-500/10 border-green-500/20 text-green-400'
                      : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                  }`}>
                    <span>{result.prediction.details.face_detection.detected ? '👤' : '⚠'}</span>
                    <span>
                      {result.prediction.details.face_detection.detected
                        ? `${result.prediction.details.face_detection.count} face(s) detected — ROI analysis applied`
                        : 'No face detected — full image analyzed'}
                    </span>
                  </div>
                )}

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => window.open(`http://localhost:8000/api/report/${result.id}`, '_blank')}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-700 hover:bg-gray-800 text-gray-300 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    PDF Report
                  </button>
                  <button
                    onClick={() => window.open(`http://localhost:8000/api/export-csv/${result.id}`, '_blank')}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-green-700/40 hover:bg-green-900/20 text-green-400 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Export CSV
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
             <div className="bg-gray-900/50 border border-gray-800/50 rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <Shield className="w-16 h-16 text-gray-700 mb-4" />
                <h3 className="text-xl font-medium text-gray-400 mb-2">Awaiting Media</h3>
                <p className="text-gray-600 text-sm max-w-xs">Upload a file and run analysis to see the detection results here.</p>
             </div>
          )}
        </AnimatePresence>
      </div>

      {/* CNN Extraction Status */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-500 animate-pulse" />
              CNN + ViT Processing Pipeline
            </h3>
            <div className="space-y-3">
              {['L1: Grayscale Normalization', 'L2: High Contrast Edge Detection', 'L3: Inverted Artifact Map', 'L4: Frequency Anomaly Extraction'].map((label, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                  <div className="flex-1 bg-gray-800 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.5, delay: i * 0.3, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
                    />
                  </div>
                  <span className="text-xs font-mono text-gray-400 w-44">{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-cyan-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              Extracting temporal sequence vectors for ViT analysis...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Forensic Map Visualisations (Image only) */}
      <AnimatePresence>
        {result && result.prediction?.details?.forensic_maps && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <Activity className="w-5 h-5 text-yellow-500" />
              Pixel-Level Forensic Analysis Maps
            </h3>
            <p className="text-xs text-gray-500 mb-5">Real forensic output generated using ELA, FFT, and Noise Residual techniques{result.prediction.details.face_detection?.detected ? ' — analysis focused on detected face ROI' : ''}.</p>

            {/* ELA Overlay Hero — full width */}
            {result.prediction.details.forensic_maps.overlay && (
              <div className="rounded-xl overflow-hidden border border-yellow-500/30 bg-black mb-4">
                <img
                  src={`data:image/jpeg;base64,${result.prediction.details.forensic_maps.overlay}`}
                  alt="ELA Heatmap Overlay"
                  className="w-full object-cover max-h-72"
                />
                <div className="p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-yellow-300">🔥 ELA Heatmap Overlay</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Original image with manipulation heatmap blended — red/yellow areas indicate high re-compression error (likely edited)</p>
                  </div>
                  <span className="text-xs font-mono text-yellow-400 ml-4">{(result.prediction.details.ela_score * 100).toFixed(1)}%</span>
                </div>
              </div>
            )}

            {/* 3 technical maps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { key: 'ela', label: 'Error Level Analysis (ELA)', desc: 'JPEG re-compression inconsistencies — bright = manipulated', score: result.prediction.details.ela_score, color: 'text-red-400' },
                { key: 'fft', label: 'FFT Frequency Spectrum', desc: 'Spectral artifacts — GAN images show grid-like patterns', score: result.prediction.details.fft_score, color: 'text-blue-400' },
                { key: 'noise', label: 'Noise Residual Map', desc: 'Sensor noise inconsistency — fake regions break noise patterns', score: result.prediction.details.noise_score, color: 'text-purple-400' },
              ].map(({ key, label, desc, score, color }) => (
                <div key={key} className="rounded-xl overflow-hidden border border-gray-700 bg-black">
                  <img
                    src={`data:image/jpeg;base64,${result.prediction.details.forensic_maps[key]}`}
                    alt={label}
                    className="w-full aspect-video object-cover"
                  />
                  <div className="p-3">
                    <p className="text-xs font-semibold text-gray-200">{label}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5 mb-2">{desc}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-800 rounded-full h-1.5 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-yellow-500 to-red-500 rounded-full" style={{ width: `${Math.round(score * 100)}%` }} />
                      </div>
                      <span className={`text-xs font-mono ${color}`}>{(score * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Frame Gallery */}
      <AnimatePresence>
        {result && result.prediction?.details?.video_frames?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-400" />
              Extracted Video Frames (ViT Input Sequence)
            </h3>
            <p className="text-xs text-gray-500 mb-5">
              16 evenly-spaced frames extracted from your video. Highlighted frames were flagged as suspicious by the temporal model.
            </p>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {result.prediction.details.frame_data.map((frame, i) => {
                const thumb = result.prediction.details.video_frames[i];
                const isSuspicious = frame.status === 'SUSPICIOUS';
                return (
                  <div
                    key={i}
                    className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                      isSuspicious ? 'border-red-500 shadow-lg shadow-red-500/20' : 'border-gray-700'
                    }`}
                  >
                    {thumb ? (
                      <img
                        src={`data:image/jpeg;base64,${thumb}`}
                        alt={frame.frame_id}
                        className="w-full aspect-video object-cover"
                      />
                    ) : (
                      <div className="w-full aspect-video bg-gray-800 flex items-center justify-center">
                        <span className="text-gray-600 text-[9px]">N/A</span>
                      </div>
                    )}
                    {/* Label bar */}
                    <div className={`absolute bottom-0 left-0 right-0 px-1 py-0.5 text-center text-[8px] font-mono ${
                      isSuspicious ? 'bg-red-500/80 text-white' : 'bg-black/70 text-gray-300'
                    }`}>
                      {frame.frame_id}
                    </div>
                    {/* Suspicious badge */}
                    {isSuspicious && (
                      <div className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded border-2 border-red-500 inline-block"/><span>Suspicious frame</span></span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded border-2 border-gray-600 inline-block"/><span>Normal frame</span></span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Frame Data Table */}
      <AnimatePresence>
        {result && result.prediction && result.prediction.details && result.prediction.details.frame_data && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl"
          >
            {/* Dynamic title based on analysis type */}
            <h3 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-500" />
              {result.prediction?.details?.analysis_type === 'forensic'
                ? 'Spatial Region Analysis (4×4 Grid)'
                : 'Temporal Frame Analysis (ViT Sequence)'}
            </h3>
            <p className="text-xs text-gray-500 mb-5">
              {result.prediction?.details?.analysis_type === 'forensic'
                ? 'Image divided into 16 facial regions. ELA & Noise score computed per region to identify manipulated areas.'
                : 'Video divided into 16 temporal frames. Attention & Artifact probability assessed per frame by the ViT model.'}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-400">
                <thead className="text-xs text-gray-500 uppercase bg-gray-800/50">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">
                      {result.prediction?.details?.analysis_type === 'forensic' ? 'Region' : 'Frame'}
                    </th>
                    {result.prediction?.details?.analysis_type === 'forensic' ? (
                      <>
                        <th className="px-4 py-3">ELA Score</th>
                        <th className="px-4 py-3">Noise Var.</th>
                      </>
                    ) : (
                      <th className="px-4 py-3">Attention Score</th>
                    )}
                    <th className="px-4 py-3">Artifact Prob.</th>
                    <th className="px-4 py-3 rounded-tr-lg">Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {result.prediction.details.frame_data.map((frame, idx) => (
                    <tr key={idx} className={`hover:bg-gray-800/30 transition-colors ${frame.status === 'SUSPICIOUS' ? 'border-l-2 border-red-500/50' : ''}`}>
                      <td className="px-4 py-3 font-medium text-gray-200">{frame.frame_id}</td>
                      {result.prediction?.details?.analysis_type === 'forensic' ? (
                        <>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-gray-800 rounded-full h-1.5 overflow-hidden">
                                <div className="h-full bg-red-500 rounded-full" style={{ width: `${(frame.ela_region * 100)}%` }} />
                              </div>
                              <span className="font-mono text-red-400 text-xs">{(frame.ela_region * 100).toFixed(1)}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-gray-800 rounded-full h-1.5 overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${(frame.noise_region * 100)}%` }} />
                              </div>
                              <span className="font-mono text-purple-400 text-xs">{(frame.noise_region * 100).toFixed(1)}%</span>
                            </div>
                          </td>
                        </>
                      ) : (
                        <td className="px-4 py-3 font-mono text-blue-400">{frame.attention_score.toFixed(3)}</td>
                      )}
                      <td className="px-4 py-3 font-mono text-orange-400">{(frame.artifact_prob * 100).toFixed(1)}%</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          frame.status === 'SUSPICIOUS' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30'
                        }`}>
                          {frame.status === 'SUSPICIOUS' ? '⚠ SUSPICIOUS' : '✓ NORMAL'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UploadSection;
