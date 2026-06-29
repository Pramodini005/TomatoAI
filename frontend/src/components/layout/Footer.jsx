import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary/20 p-2 rounded-xl text-primary">
                <Leaf size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight">TomatoAI</span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mb-6">
              Empowering farmers with state-of-the-art Artificial Neural Networks for early tomato leaf disease detection. Protect your yield, increase your profits.
            </p>
            <div className="flex space-x-4 text-slate-400">
              <a href="#" className="hover:text-primary transition-colors"><Github size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/predict" className="hover:text-primary transition-colors">Predict Disease</Link></li>
              <li><Link to="/model" className="hover:text-primary transition-colors">Model Architecture</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Project</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Data Usage</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} TomatoAI Project. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 md:mt-0">
            Built with ❤️ for agriculture.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
