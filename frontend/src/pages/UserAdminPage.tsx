import React from 'react';
import { useUsers, useCreateUser } from '../api/admin';
import { 
  Users, 
  ShieldCheck, 
  Mail, 
  Briefcase, 
  Plus, 
  MoreVertical, 
  UserPlus, 
  Shield, 
  Loader2,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { clsx } from 'clsx';
import { Role } from '../types';

const RoleBadge = ({ role }: { role: Role }) => {
  const styles = {
    [Role.ADMIN]: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    [Role.CASE_WORKER]: 'bg-sky-100 text-sky-700 border-sky-200',
    [Role.FIELD_OFFICER]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    [Role.DATA_ANALYST]: 'bg-amber-100 text-amber-700 border-amber-200',
  };

  return (
    <span className={clsx("px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border", styles[role])}>
      {role.replace('_', ' ')}
    </span>
  );
};

export const UserAdminPage = () => {
  const { data: users, isLoading } = useUsers();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Staff Command</h1>
          <p className="text-slate-500 font-medium mt-1">User identity and access management</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-[0.98]">
          <UserPlus size={20} />
          Provision Access
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center gap-4">
           <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
             <Briefcase size={24} />
           </div>
           <div>
             <h3 className="font-bold text-slate-800">Operational Personnel</h3>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active directory integration</p>
           </div>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-20 flex flex-col items-center justify-center gap-3 text-slate-400">
               <Loader2 className="animate-spin" size={32} />
               <p className="font-bold uppercase tracking-widest text-xs">Authenticating staff records...</p>
            </div>
          ) : (
            <table className="w-full text-left">
               <thead>
                 <tr className="bg-slate-50/50">
                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Full Identity</th>
                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Role & Privilege</th>
                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Organization</th>
                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                 {users?.map((user: any) => (
                   <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                     <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200 group-hover:bg-white group-hover:border-indigo-200 transition-all">
                              {user.fullName.charAt(0)}
                           </div>
                           <div>
                              <p className="font-bold text-slate-800 text-sm">{user.fullName}</p>
                              <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-0.5">
                                 <Mail size={12} />
                                 {user.email}
                              </div>
                           </div>
                        </div>
                     </td>
                     <td className="px-8 py-6">
                        <RoleBadge role={user.role} />
                     </td>
                     <td className="px-8 py-6">
                        <p className="text-sm font-semibold text-slate-600">{user.organization || 'Humanity HQ'}</p>
                     </td>
                     <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           <div className={clsx("w-2 h-2 rounded-full", user.isActive ? "bg-emerald-500" : "bg-slate-300")} />
                           <span className={clsx("text-xs font-bold uppercase tracking-widest", user.isActive ? "text-emerald-600" : "text-slate-400")}>
                             {user.isActive ? 'Active' : 'Disabled'}
                           </span>
                        </div>
                     </td>
                     <td className="px-8 py-6 text-right">
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
                           <MoreVertical size={18} />
                         </button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
