import React, { useState, useEffect } from 'react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Activity, Beaker, CheckCircle, Search } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import api from '../services/api';
import { useTranslation } from 'react-i18next';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const { t } = useTranslation();
  const [summary, setSummary] = useState(null);
  const [diseaseData, setDiseaseData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, distRes] = await Promise.all([
          api.get('/analytics/summary'),
          api.get('/analytics/disease-breakdown')
        ]);
        setSummary(sumRes.data);
        setDiseaseData(distRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const pieData = {
    labels: diseaseData.map(d => d.disease.replace(/_/g, ' ')),
    datasets: [{
      data: diseaseData.map(d => d.count),
      backgroundColor: ['#16A34A', '#DC2626', '#D97706', '#7C3AED', '#3B82F6', '#14B8A6', '#F59E0B', '#8B5CF6'],
      borderWidth: 0,
    }]
  };

  const lineData = {
    labels: ['W1', 'W2', 'W3', 'W4'],
    datasets: [{
      label: 'Predictions',
      data: [12, 19, 15, 25],
      borderColor: '#16A34A',
      tension: 0.4
    }]
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900/50">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6">{t('dashboard.title')}</h1>
        
        {loading ? (
          <div className="flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
        ) : (
          <>
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{t('dashboard.total_predictions')}</p>
                    <h3 className="text-3xl font-bold mt-2">{summary?.total_predictions || 0}</h3>
                  </div>
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-xl"><Search size={24} /></div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{t('dashboard.diseases_found')}</p>
                    <h3 className="text-3xl font-bold mt-2">{summary?.diseases_found || 0}</h3>
                  </div>
                  <div className="bg-red-100 text-red-600 p-3 rounded-xl"><Activity size={24} /></div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{t('dashboard.healthy_plants')}</p>
                    <h3 className="text-3xl font-bold mt-2">{summary?.healthy_plants || 0}</h3>
                  </div>
                  <div className="bg-green-100 text-green-600 p-3 rounded-xl"><CheckCircle size={24} /></div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{t('dashboard.avg_confidence')}</p>
                    <h3 className="text-3xl font-bold mt-2">{((summary?.avg_confidence || 0) * 100).toFixed(1)}%</h3>
                  </div>
                  <div className="bg-purple-100 text-purple-600 p-3 rounded-xl"><Beaker size={24} /></div>
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="font-bold mb-4">{t('dashboard.trend')}</h3>
                <div className="h-64"><Line data={lineData} options={{ maintainAspectRatio: false }} /></div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="font-bold mb-4">{t('dashboard.distribution')}</h3>
                <div className="h-64"><Doughnut data={pieData} options={{ maintainAspectRatio: false }} /></div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
