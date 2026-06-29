import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import api from '../services/api';

import ImageUploader from '../components/prediction/ImageUploader';
import SeverityBadge from '../components/prediction/SeverityBadge';
import AIBotSolution from '../components/prediction/AIBotSolution';
import Top3Predictions from '../components/prediction/Top3Predictions';
import DiseaseInfoPanel from '../components/prediction/DiseaseInfoPanel';
import HeatmapViewer from '../components/prediction/HeatmapViewer';
import ConfidenceChart from '../components/prediction/ConfidenceChart';
import WeatherRiskPanel from '../components/weather/WeatherRiskPanel';
import Button from '../components/ui/Button';

const Predict = () => {
  const { t } = useTranslation();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageSelect = (file) => {
    setImage(file);
    setResult(null); // Clear previous result
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  const handlePredict = async () => {
    if (!image) {
      toast.error('Please select an image first.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', image);

    try {
      const response = await api.post('/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
      toast.success('Analysis complete!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = () => {
    toast.info('Exporting report as PDF... (Mock functionality)');
    // Implementation would use html2pdf.js or similar
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('predict.title')}</h1>
        <p className="text-slate-500">{t('predict.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Uploader */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-700 p-6">
            <ImageUploader onImageSelect={handleImageSelect} isLoading={loading} />
            
            <div className="mt-6">
              <Button 
                onClick={handlePredict} 
                disabled={!image || loading} 
                className="w-full py-3 text-lg"
              >
                {loading ? t('predict.analyzing') : t('predict.predict_btn')}
              </Button>
            </div>
          </div>
          
          <WeatherRiskPanel />
        </div>

        {/* Right Column - Results */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[400px] border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl flex flex-col items-center justify-center text-slate-400"
              >
                <div className="text-center p-8">
                  <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-slate-600 dark:text-slate-300">{t('predict.awaiting')}</h3>
                  <p className="mt-2">{t('predict.awaiting_desc')}</p>
                </div>
              </motion.div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Result Overview Card */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <div className="bg-gradient-to-r from-slate-100 to-white dark:from-slate-800 dark:to-slate-750 p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-extrabold mb-1">{result.disease}</h2>
                      <p className="text-slate-500 italic mb-3">{result.scientific_name}</p>
                      <SeverityBadge severity={result.severity} />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black text-primary">{(result.confidence * 100).toFixed(1)}%</div>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('predict.confidence')}</div>
                    </div>
                  </div>
                  
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">{t('predict.health_score')}</h4>
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                              <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-200 dark:text-slate-700" />
                              <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" 
                                strokeDasharray={175.9} strokeDashoffset={175.9 - (175.9 * result.health_score) / 100}
                                className={result.health_score > 70 ? 'text-green-500' : result.health_score > 40 ? 'text-amber-500' : 'text-red-500'} 
                              />
                            </svg>
                            <span className="absolute font-bold">{result.health_score}</span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {result.health_score > 70 ? 'Good' : result.health_score > 40 ? 'Fair' : 'Poor'} {t('predict.condition')}
                          </p>
                        </div>
                      </div>
                      
                      <Top3Predictions top3={result.top3} />
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Probability Distribution</h4>
                      <ConfidenceChart distribution={result.probability_distribution} />
                    </div>
                  </div>
                  
                  {/* AI Bot Solution Component */}
                  <AIBotSolution 
                    diseaseName={result.disease} 
                    isHealthy={result.disease.toLowerCase().includes('healthy')}
                  />
                  
                </div>

                {/* Processing Info */}
                <div className="flex justify-between items-center text-xs text-slate-500 bg-slate-100 dark:bg-slate-800/50 px-4 py-2 rounded-lg">
                  <span>ID: {result.prediction_id.split('-')[0]}</span>
                  <span>Processed in {result.processing_time_ms}ms</span>
                  <Button variant="ghost" onClick={handleExportPDF} className="!p-1 text-xs underline">Export PDF</Button>
                </div>

                <HeatmapViewer heatmapUrl={result.heatmap_url} originalImgUrl={preview} />
                
                <DiseaseInfoPanel info={result.disease_info} advisory={result.farmer_advisory} />
                
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Predict;
