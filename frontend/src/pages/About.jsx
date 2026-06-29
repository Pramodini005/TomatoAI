import React from 'react';
import { Code, Database, Server, Smartphone } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">About TomatoAI</h1>
      <p className="text-xl text-slate-500 text-center mb-16">
        An advanced AI solution designed to help farmers identify and treat tomato plant diseases early, 
        preventing crop loss and ensuring food security.
      </p>

      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-4 border-b pb-2">The Problem</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Tomato crops are highly vulnerable to numerous fungal, bacterial, and viral diseases. 
            Late detection often results in significant yield loss. Traditional diagnosis requires 
            agricultural experts, which is time-consuming and expensive for rural farmers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 border-b pb-2">Our Technology Stack</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-3">
                <Smartphone className="text-primary" />
                <h3 className="font-bold">Frontend (React + Vite)</h3>
              </div>
              <p className="text-sm text-slate-500">Fast, responsive UI built with React 18, styled with TailwindCSS, and optimized with Framer Motion animations.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-3">
                <Server className="text-blue-500" />
                <h3 className="font-bold">Backend (FastAPI)</h3>
              </div>
              <p className="text-sm text-slate-500">High-performance async Python backend providing REST APIs, authentication, and request handling.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-3">
                <Code className="text-amber-500" />
                <h3 className="font-bold">Machine Learning</h3>
              </div>
              <p className="text-sm text-slate-500">Custom Artificial Neural Network (ANN) trained using TensorFlow/Keras exclusively on the PlantVillage dataset.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-3">
                <Database className="text-purple-500" />
                <h3 className="font-bold">Database (SQLite)</h3>
              </div>
              <p className="text-sm text-slate-500">Async SQLAlchemy ORM managing user data, prediction history, and analytics.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
