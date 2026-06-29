import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, CheckCircle, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Comprehensive agricultural knowledge base
const SOLUTIONS = {
  "Pepper__bell___Bacterial_spot": [
    "Apply copper-based bactericides early in the disease cycle.",
    "Ensure adequate spacing between plants to improve air circulation.",
    "Avoid overhead watering; use drip irrigation instead.",
    "Remove and destroy infected plant debris immediately."
  ],
  "Potato___Early_blight": [
    "Apply fungicides like chlorothalonil or mancozeb at the first sign of symptoms.",
    "Practice crop rotation with non-solanaceous crops.",
    "Ensure proper fertilization to keep plants vigorous.",
    "Harvest potatoes only when vines are completely dead to protect tubers."
  ],
  "Pepper__bell___healthy": [
    "Your plant looks fantastic! Keep up the good work.",
    "Continue standard watering and fertilization schedules.",
    "Monitor weekly for any signs of pests or nutrient deficiencies."
  ]
};

// Fallback if disease is not in our direct KB
const FALLBACK_SOLUTION = [
  "Isolate the affected plant to prevent spread.",
  "Prune infected leaves using sterilized shears.",
  "Apply a broad-spectrum organic fungicide (like Neem Oil) as a precaution.",
  "Ensure the plant is not overwatered and receives adequate sunlight."
];

const AIBotSolution = ({ diseaseName, isHealthy }) => {
  const { t } = useTranslation();
  const [displayedText, setDisplayedText] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const solutions = SOLUTIONS[diseaseName] || FALLBACK_SOLUTION;

  useEffect(() => {
    // Reset when disease changes
    setDisplayedText([]);
    setCurrentIndex(0);
  }, [diseaseName]);

  useEffect(() => {
    if (currentIndex < solutions.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => [...prev, solutions[currentIndex]]);
        setCurrentIndex(prev => prev + 1);
      }, 800); // typing delay per bullet point
      return () => clearTimeout(timer);
    }
  }, [currentIndex, solutions]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="m-6 border border-white/20 bg-gradient-to-br from-slate-900/80 to-slate-800/90 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl relative"
    >
      {/* Animated glowing border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-primary/20 to-violet-500/10 opacity-50 animate-pulse pointer-events-none"></div>

      <div className="bg-white/5 px-6 py-4 flex items-center gap-4 border-b border-white/10 relative z-10">
        <div className="bg-gradient-to-br from-primary to-red-600 p-2.5 rounded-xl text-white shadow-lg shadow-red-500/20">
          <Bot size={24} />
        </div>
        <div>
          <h3 className="font-bold text-white text-lg flex items-center gap-2">
            {t('predict.bot_title') || 'AgriBot AI Assistant'} <Sparkles size={18} className="text-yellow-400" />
          </h3>
          <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">{t('predict.bot_subtitle') || 'Expert Analysis & Actions'}</p>
        </div>
      </div>
      
      <div className="p-6 space-y-5 relative z-10">
        <p className="text-sm font-medium text-slate-300">
          {t('predict.bot_intro') || 'Based on the detection of'} <span className="font-bold text-white bg-white/10 px-2 py-1 rounded-md">{diseaseName.replace(/_/g, ' ')}</span>, {t('predict.bot_outro') || 'here is the recommended protocol:'}
        </p>
        
        <ul className="space-y-4 mt-4">
          {displayedText.map((step, idx) => (
            <motion.li 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors"
            >
              {isHealthy ? (
                <CheckCircle className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              )}
              <span className="text-slate-200 text-sm leading-relaxed font-light">
                {step}
              </span>
            </motion.li>
          ))}
        </ul>

        {currentIndex < solutions.length && (
          <div className="flex items-center gap-3 text-slate-400 text-sm mt-6 bg-black/20 w-fit px-4 py-2 rounded-full border border-white/5">
            <span className="flex gap-1.5">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </span>
            <span className="italic font-light">{t('predict.bot_typing') || 'AI is typing...'}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AIBotSolution;
