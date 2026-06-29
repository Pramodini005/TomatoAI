import React from 'react';

const Top3Predictions = ({ top3 }) => {
  if (!top3 || top3.length === 0) return null;

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-slate-700 dark:text-slate-300">Alternative Possibilities</h4>
      <div className="space-y-3">
        {top3.slice(1).map((pred, idx) => (
          <div key={idx} className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-1">
              <span className="font-medium text-sm">{pred.disease.replace(/_/g, ' ')}</span>
              <span className="text-xs font-bold">{(pred.confidence * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
              <div 
                className="bg-slate-400 dark:bg-slate-500 h-1.5 rounded-full" 
                style={{ width: `${pred.confidence * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Top3Predictions;
