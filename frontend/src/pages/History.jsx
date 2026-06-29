import React, { useState, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import api from '../services/api';
import { Download, Trash2, ExternalLink } from 'lucide-react';
import { toast } from 'react-toastify';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/history');
      setHistory(res.data);
    } catch (error) {
      toast.error('Failed to load history');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.delete(`/history/${id}`);
        setHistory(history.filter(h => h.id !== id));
        toast.success('Deleted successfully');
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleExport = async () => {
    try {
      const res = await api.get('/reports/export?format=csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'predictions_history.csv');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      toast.error('Export failed');
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900/50">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Prediction History</h1>
          <Button onClick={handleExport} variant="outline" className="text-sm py-1.5"><Download size={16} /> Export CSV</Button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-500 uppercase tracking-wider">
                  <th className="p-4">Date</th>
                  <th className="p-4">Disease</th>
                  <th className="p-4">Confidence</th>
                  <th className="p-4">Severity</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" className="p-8 text-center">Loading...</td></tr>
                ) : history.length === 0 ? (
                  <tr><td colSpan="5" className="p-8 text-center">No predictions found.</td></tr>
                ) : (
                  history.map((item) => (
                    <tr key={item.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-4 text-sm">{new Date(item.created_at).toLocaleString()}</td>
                      <td className="p-4 font-medium">{item.disease.replace(/_/g, ' ')}</td>
                      <td className="p-4">{(item.confidence * 100).toFixed(1)}%</td>
                      <td className="p-4">
                        <Badge variant={item.severity_level === 'Critical' ? 'danger' : item.severity_level === 'High' ? 'warning' : 'primary'}>
                          {item.severity_level}
                        </Badge>
                      </td>
                      <td className="p-4 flex gap-2">
                        <button className="text-slate-400 hover:text-primary"><ExternalLink size={18} /></button>
                        <button className="text-slate-400 hover:text-danger" onClick={() => handleDelete(item.id)}><Trash2 size={18} /></button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
