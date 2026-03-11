import React from 'react';
import { useAuditLogs } from '../api/admin';
import { 
  ShieldCheck, 
  Search, 
  History, 
  User, 
  Database, 
  Globe, 
  Calendar,
  Loader2,
  AlertTriangle
} from 'lucide-react';
import { clsx } from 'clsx';

const ActionBadge = ({ action }: { action: string }) => {
  const styles: any = {
    'CREATE': 'bg-emerald-100 text-emerald-700',
    'UPDATE': 'bg-sky-100 text-sky-700',
    'DELETE': 'bg-rose-100 text-rose-700',
    'LOGIN': 'bg-indigo-100 text-indigo-700',
  };

  return (
    <span className={clsx("px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest", styles[action] || 'bg-slate-100 text-slate-600')}>
      {action}
    </span>
  );
};

export const AuditLogsPage = () => {
  const { data: logs, isLoading } = useAuditLogs({});

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">System Audit</h1>
        <p className="text-slate-500 font-medium mt-1">Integrity monitoring and access trail</p>
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-800">
        <div className="p-8 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900/50">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sky-500/10 rounded-2xl flex items-center justify-center text-sky-500 border border-sky-500/20">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white">Activity Timeline</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Real-time ledger access</p>
              </div>
           </div>
           
           <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-4 top-2.5 text-slate-500" size={16} />
                <input 
                  type="text" 
                  placeholder="Filter logs..."
                  className="bg-slate-800 border-none rounded-xl pl-10 pr-4 py-2.5 outline-none text-sm font-medium text-slate-300 focus:ring-2 focus:ring-sky-500/30"
                />
              </div>
           </div>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-20 flex flex-col items-center justify-center gap-3 text-slate-500">
               <Loader2 className="animate-spin" size={32} />
               <p className="font-bold uppercase tracking-widest text-[10px]">Securely retrieving ledger...</p>
            </div>
          ) : (
            <table className="w-full text-left">
               <thead>
                 <tr className="bg-slate-800/30">
                   <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Timestamp</th>
                   <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Operator</th>
                   <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Action</th>
                   <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Domain</th>
                   <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Network Info</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-800">
                 {logs?.map((log: any) => (
                   <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                     <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
                           <Calendar size={12} className="text-slate-600" />
                           {new Date(log.timestamp).toLocaleString()}
                        </div>
                     </td>
                     <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 text-xs font-bold border border-slate-700">
                              {log.user?.fullName.charAt(0)}
                           </div>
                           <p className="text-xs font-bold text-slate-200">{log.user?.fullName}</p>
                        </div>
                     </td>
                     <td className="px-8 py-5">
                        <ActionBadge action={log.action} />
                     </td>
                     <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                           <Database size={12} className="text-slate-600" />
                           {log.tableName}
                           <span className="text-[10px] font-mono bg-slate-800 px-1 rounded text-slate-500">#{log.recordId.substring(0, 8)}</span>
                        </div>
                     </td>
                     <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-slate-500 text-[10px] font-mono">
                           <Globe size={12} />
                           {log.ipAddress || '0.0.0.0'}
                        </div>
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
