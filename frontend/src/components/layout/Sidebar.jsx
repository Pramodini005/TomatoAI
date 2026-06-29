import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, History, Settings, Users, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const { user } = useAuth();
  
  const links = [
    { name: t('nav.dashboard'), icon: LayoutDashboard, path: '/dashboard' },
    { name: t('nav.history'), icon: History, path: '/history' }
  ];

  if (user?.role === 'admin') {
    links.push({ name: 'Admin Users', icon: Users, path: '/admin/users' });
    links.push({ name: 'System Logs', icon: Settings, path: '/admin/logs' });
    links.push({ name: 'Dataset Stats', icon: Database, path: '/admin/dataset' });
  }

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:block shrink-0">
      <div className="h-full px-3 py-4 overflow-y-auto">
        <ul className="space-y-2 font-medium">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname.startsWith(link.path);
            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`flex items-center p-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary text-white hover:bg-red-600' 
                      : 'text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon size={20} className={isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'} />
                  <span className="ml-3">{link.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
