import React from 'react';
import Badge from '../ui/Badge';
import { motion } from 'framer-motion';

const SeverityBadge = ({ severity }) => {
  if (!severity) return null;

  const colorMap = {
    'Healthy': 'bg-green-100 text-green-800 border-green-200',
    'Low': 'bg-blue-100 text-blue-800 border-blue-200',
    'Moderate': 'bg-amber-100 text-amber-800 border-amber-200',
    'High': 'bg-orange-100 text-orange-800 border-orange-200',
    'Critical': 'bg-red-100 text-red-800 border-red-200',
  };

  const classes = colorMap[severity.level] || colorMap['Low'];

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${classes} font-semibold`}
    >
      <span className="relative flex h-3 w-3">
        {(severity.level === 'High' || severity.level === 'Critical') && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-40"></span>
        )}
        <span className="relative inline-flex rounded-full h-3 w-3 bg-current"></span>
      </span>
      {severity.level} Severity
    </motion.div>
  );
};

export default SeverityBadge;
