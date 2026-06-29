import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Droplets, Wind, Thermometer, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Section = ({ title, icon: Icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden mb-3">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
      >
        <div className="flex items-center gap-2 font-semibold">
          {Icon && <Icon size={18} className="text-primary" />}
          {title}
        </div>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white dark:bg-slate-900"
          >
            <div className="p-4 text-sm text-slate-600 dark:text-slate-300">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DiseaseInfoPanel = ({ info, advisory }) => {
  const { t } = useTranslation();
  if (!info || !advisory) return null;

  return (
    <div className="mt-6 space-y-2">
      <h3 className="text-lg font-bold mb-4">{t('predict.detailed_analysis') || 'Detailed Analysis'}</h3>
      
      <Section title={t('predict.immediate_action') || 'Immediate Action Plan'} icon={ShieldAlert} defaultOpen={true}>
        <div className="space-y-4">
          <div>
            <h5 className="font-semibold text-danger mb-2">{t('predict.priority_actions') || 'Priority Actions:'}</h5>
            <ul className="list-disc pl-5 space-y-1">
              {advisory.immediate_actions.map((act, i) => <li key={i}>{act}</li>)}
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-2">{t('predict.treatment_steps') || 'Treatment Steps:'}</h5>
            <ul className="list-decimal pl-5 space-y-1">
              {advisory.step_by_step_treatment.map((act, i) => <li key={i}>{act}</li>)}
            </ul>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-200 dark:border-amber-800">
            <strong>{t('predict.risk_if_untreated') || 'Risk if untreated:'}</strong> {advisory.estimated_crop_loss_if_untreated}
          </div>
        </div>
      </Section>

      <Section title={t('predict.disease_information') || 'Disease Information'} icon={Droplets}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <strong className="block mb-1">{t('predict.symptoms') || 'Symptoms:'}</strong>
            <p>{info.symptoms}</p>
          </div>
          <div>
            <strong className="block mb-1">{t('predict.cause') || 'Cause:'}</strong>
            <p className="italic">{info.cause}</p>
          </div>
          <div>
            <strong className="block mb-1">{t('predict.spread_mechanism') || 'Spread Mechanism:'}</strong>
            <p>{info.spread}</p>
          </div>
          <div>
            <strong className="block mb-1">{t('predict.favorable_conditions') || 'Favorable Conditions:'}</strong>
            <p>{info.weather_conditions}</p>
          </div>
        </div>
      </Section>

      <Section title={t('predict.treatment_options') || 'Treatment Options'} icon={Thermometer}>
        <div className="space-y-4">
          {info.organic_treatments.length > 0 && (
            <div>
              <strong className="block mb-1 text-green-600">{t('predict.organic') || 'Organic:'}</strong>
              <ul className="list-disc pl-5">
                {info.organic_treatments.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
          {info.chemical_treatments.length > 0 && (
            <div>
              <strong className="block mb-1 text-orange-600">{t('predict.chemical') || 'Chemical:'}</strong>
              <ul className="list-disc pl-5">
                {info.chemical_treatments.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
};

export default DiseaseInfoPanel;
