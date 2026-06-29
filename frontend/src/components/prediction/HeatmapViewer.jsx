import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';

const HeatmapViewer = ({ heatmapUrl, originalImgUrl }) => {
  const { t } = useTranslation();
  const [showHeatmap, setShowHeatmap] = useState(false);

  if (!heatmapUrl) return null;

  const url = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
  const fullHeatmapUrl = `${url}${heatmapUrl}`;

  return (
    <div className="mt-6 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h4 className="font-bold">{t('predict.heatmap_title') || 'Model Attention Heatmap'}</h4>
          <p className="text-sm text-slate-500">{t('predict.heatmap_desc') || "See which parts of the leaf influenced the AI's decision."}</p>
        </div>
        <Button 
          variant={showHeatmap ? 'primary' : 'outline'} 
          onClick={() => setShowHeatmap(!showHeatmap)}
          className="text-sm py-1.5"
        >
          {showHeatmap ? (t('predict.hide_heatmap') || 'Hide Heatmap') : (t('predict.show_heatmap') || 'Show Heatmap')}
        </Button>
      </div>

      <div className="relative rounded-lg overflow-hidden bg-black flex justify-center aspect-square md:aspect-video max-h-[300px]">
        {/* We use the original image preview passed from uploader if available, otherwise just heatmap */}
        <img 
          src={showHeatmap ? fullHeatmapUrl : (originalImgUrl || fullHeatmapUrl)} 
          alt="Heatmap" 
          className="h-full w-auto object-contain transition-opacity duration-500"
        />
      </div>
    </div>
  );
};

export default HeatmapViewer;
