import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Network, Layers, GitCommit, GitBranch } from 'lucide-react';

const ModelArchitecture = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/analytics/model-stats').then(res => setStats(res.data)).catch(console.error);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-4">Artificial Neural Network Architecture</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Our system is powered by a custom-built, deep Artificial Neural Network optimized specifically for agricultural image classification without relying on pre-trained CNNs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2"><Network className="text-primary"/> Network Flow</h3>
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-l-4 border-blue-500">
              <div className="font-bold">Input Layer</div>
              <div className="text-sm text-slate-500">128x128x3 Image → Flattened to 49,152 vector</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-l-4 border-primary">
              <div className="font-bold">Hidden Layer 1 (Dense)</div>
              <div className="text-sm text-slate-500">256 Neurons + ReLU + BatchNorm + Dropout(0.4)</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-l-4 border-primary">
              <div className="font-bold">Hidden Layer 2 (Dense)</div>
              <div className="text-sm text-slate-500">128 Neurons + ReLU + BatchNorm + Dropout(0.3)</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-l-4 border-primary">
              <div className="font-bold">Hidden Layer 3 (Dense)</div>
              <div className="text-sm text-slate-500">64 Neurons + ReLU + Dropout(0.2)</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-l-4 border-amber-500">
              <div className="font-bold">Output Layer</div>
              <div className="text-sm text-slate-500">10 Neurons (Classes) + Softmax Activation</div>
            </div>
          </div>
        </div>

        {stats && (
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold mb-6">Model Specifications</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-sm text-slate-500 mb-1">Total Parameters</p>
                <p className="text-2xl font-bold">{stats.total_parameters.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Training Date</p>
                <p className="text-2xl font-bold">{stats.training_date}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Optimizer</p>
                <p className="text-2xl font-bold">Adam (lr=0.001)</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Loss Function</p>
                <p className="text-lg font-bold">Categorical Crossentropy</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
              <h4 className="font-semibold mb-4">Performance Metrics</h4>
              <div className="space-y-3">
                {Object.entries(stats.metrics).map(([key, val]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="capitalize text-slate-600 dark:text-slate-400">{key.replace('_', ' ')}</span>
                    <div className="w-1/2 flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 dark:bg-slate-700 h-2 rounded-full">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${val * 100}%` }}></div>
                      </div>
                      <span className="text-sm font-bold">{(val * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Visual representation placeholder for confusion matrix/curves */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl h-64 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700">
          <GitBranch size={48} className="text-slate-400 mb-4" />
          <p className="font-medium text-slate-500">Confusion Matrix Visualization</p>
          <p className="text-xs text-slate-400">Generated during training</p>
        </div>
        <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl h-64 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700">
          <GitCommit size={48} className="text-slate-400 mb-4" />
          <p className="font-medium text-slate-500">Loss / Accuracy Curves</p>
          <p className="text-xs text-slate-400">Generated during training</p>
        </div>
      </div>
    </div>
  );
};

export default ModelArchitecture;
