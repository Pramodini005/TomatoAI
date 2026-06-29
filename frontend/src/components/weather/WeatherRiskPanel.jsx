import React, { useState } from 'react';
import { CloudRain, ThermometerSun, Droplets } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';
import api from '../../services/api';

const WeatherRiskPanel = () => {
  const { t } = useTranslation();
  const [weather, setWeather] = useState({ temp: 25, humidity: 60, rain: 0 });
  const [risk, setRisk] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkRisk = async () => {
    setLoading(true);
    try {
      const res = await api.post('/predict/weather-risk', {
        temperature: Number(weather.temp),
        humidity: Number(weather.humidity),
        rainfall: Number(weather.rain)
      });
      setRisk(res.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 mt-6">
      <h3 className="text-xl font-bold mb-4">{t('weather.title') || 'Weather Risk Assessment'}</h3>
      <p className="text-sm text-slate-500 mb-6">{t('weather.subtitle') || 'Enter current weather conditions to get disease risk prediction.'}</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1 flex items-center gap-1"><ThermometerSun size={16}/> {t('weather.temp') || 'Temp (°C)'}</label>
          <input 
            type="number" 
            value={weather.temp}
            onChange={(e) => setWeather({...weather, temp: e.target.value})}
            className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 flex items-center gap-1"><Droplets size={16}/> {t('weather.humidity') || 'Humidity (%)'}</label>
          <input 
            type="number" 
            value={weather.humidity}
            onChange={(e) => setWeather({...weather, humidity: e.target.value})}
            className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 flex items-center gap-1"><CloudRain size={16}/> {t('weather.rain') || 'Rain (mm)'}</label>
          <input 
            type="number" 
            value={weather.rain}
            onChange={(e) => setWeather({...weather, rain: e.target.value})}
            className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
          />
        </div>
      </div>
      
      <Button onClick={checkRisk} disabled={loading} className="w-full mb-4">
        {loading ? (t('weather.calculating') || 'Calculating...') : (t('weather.check_btn') || 'Check Risk')}
      </Button>
      
      {risk && (
        <div className={`p-4 rounded-xl border ${risk.risk_level === 'High' ? 'bg-red-50 border-red-200 text-red-800' : risk.risk_level === 'Moderate' ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-green-50 border-green-200 text-green-800'}`}>
          <h4 className="font-bold flex items-center gap-2">
            {t('weather.risk_level') || 'Risk Level'}: {t(`weather.risk_${risk.risk_level.toLowerCase()}`) || risk.risk_level}
          </h4>
          <p className="text-sm mt-1">{risk.message}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherRiskPanel;
