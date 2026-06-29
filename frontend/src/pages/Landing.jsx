import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Activity, BarChart3, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -5 }}
    className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 hover:border-primary/50 transition-all duration-300"
  >
    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
  </motion.div>
);

const Landing = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative overflow-hidden min-h-[90vh] flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('/giant_tomato_bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Luxury Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90 backdrop-blur-[2px]"></div>

        {/* Animated Background Particles / Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-primary/20 rounded-full blur-3xl"
              style={{
                width: Math.random() * 400 + 100,
                height: Math.random() * 400 + 100,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-24 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-10 p-10 rounded-[3rem] bg-slate-900/30 backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="inline-block py-1.5 px-4 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-sm font-bold tracking-widest text-red-200 mb-2 uppercase"
            >
              Premium AI Diagnostics
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              {t('landing.hero_title') || "AI-Powered Tomato Leaf Disease Detection"}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
              {t('landing.hero_subtitle') || "Protect your crop with cutting-edge Artificial Neural Networks. Experience the pinnacle of agricultural technology."}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Link to="/predict">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(239, 68, 68, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-primary to-red-600 hover:from-red-500 hover:to-red-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-red-500/20 flex items-center justify-center gap-3 transition-all"
                >
                  {t('landing.cta') || "Analyze a leaf"} <ArrowRight size={22} />
                </motion.button>
              </Link>
              <Link to="/model">
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-10 py-5 bg-white/5 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold text-lg transition-all"
                >
                  How it works
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white dark:bg-slate-900 py-12 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-200 dark:divide-slate-800">
            <div>
              <div className="text-4xl font-extrabold text-primary mb-2">95.2%</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-slate-800 dark:text-white mb-2">10</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Disease Classes</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-slate-800 dark:text-white mb-2">&lt;200ms</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Processing Time</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-slate-800 dark:text-white mb-2">49k+</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Images Trained</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why choose our AI system?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              We leverage advanced deep learning to bring laboratory-grade agricultural analysis directly to your smartphone or computer.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={Zap}
              title="Instant Results"
              description="Get predictions in milliseconds. Our optimized inference pipeline ensures you don't wait."
              delay={0.1}
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="High Accuracy"
              description="Trained on the comprehensive PlantVillage dataset, achieving 95.2% accuracy in diverse conditions."
              delay={0.2}
            />
            <FeatureCard 
              icon={Activity}
              title="Severity Scoring"
              description="Not just classification. We provide a computed severity score to help prioritize interventions."
              delay={0.3}
            />
            <FeatureCard 
              icon={BarChart3}
              title="Actionable Analytics"
              description="Detailed dashboards and historical tracking to monitor your crop's health trends over time."
              delay={0.4}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
