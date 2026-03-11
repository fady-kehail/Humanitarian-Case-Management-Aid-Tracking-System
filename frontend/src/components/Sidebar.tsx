import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Gift, 
  ShieldAlert, 
  LogOut,
  Settings,
  ChevronRight
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { clsx } from 'clsx';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Beneficiaries', path: '/beneficiaries' },
  { icon: Briefcase, label: 'Case Management', path: '/cases' },
  { icon: Gift, label: 'Aid Tracking', path: '/aid' },
  { icon: ShieldAlert, label: 'Audit Logs', path: '/audit' },
  { icon: Settings, label: 'Staff Admin', path: '/admin', roles: ['ADMIN'] },
];

export const Sidebar = () => {
  const { user, logout } = useAuthStore();

  return (
    <aside className="w-72 bg-slate-900 h-full flex flex-col text-slate-300">
      <div className="p-8">
        <div className="flex items-center gap-3 text-white mb-8">
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-lg shadow-sky-900/20">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight leading-none">Humanity</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-bold">Relief System</p>
          </div>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            if (item.roles && !item.roles.includes(user?.role || '')) return null;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => clsx(
                  "flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
                  isActive 
                    ? "bg-sky-600 text-white shadow-lg shadow-sky-900/40" 
                    : "hover:bg-slate-800 hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} className={clsx(
                    "transition-colors",
                    "group-hover:text-white"
                  )} />
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-3 mb-6 px-2">
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400 font-bold">
            {user?.fullName?.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">{user?.fullName}</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold truncate">{user?.role}</p>
          </div>
        </div>
        
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all font-bold text-xs uppercase tracking-widest border border-red-500/20"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};
