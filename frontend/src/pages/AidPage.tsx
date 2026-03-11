import React, { useState } from 'react';
import { useDistributions, useUpdateDistributionStatus } from '../api/aid';
import { 
  Plus, 
  Search, 
  Filter, 
  Gift, 
  Package, 
  CheckCircle, 
  XCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  MoreVertical,
  Loader2
} from 'lucide-react';
import { clsx } from 'clsx';

const StatusBadge = ({ status }: { status: string }) => {
  const styles: any = {
    'DELIVERED': 'bg-emerald-100 text-emerald-700',
    'SCHEDULED': 'bg-sky-100 text-sky-700',
    'CANCELLED': 'bg-rose-100 text-rose-700',
    'PENDING': 'bg-amber-100 text-amber-700',
  };

  return (
    <span className={clsx("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", styles[status] || 'bg-slate-100 text-slate-600')}>
      {status}
    </span>
  );
};

export const AidPage = () => {
  const [filter, setFilter] = useState({});
  const { data: distributions, isLoading } = useDistributions(filter);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Distribution Hub</h1>
          <p className="text-slate-500 font-medium mt-1">Monitor and coordinate aid delivery missions</p>
        </div>
        <button className="bg-sky-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-sky-700 shadow-xl shadow-sky-100">
          <Package size={20} />
          Plan Distribution
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
             <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600">
                    <Gift size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Support History</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global tracking system</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="relative">
                      <Search className="absolute left-4 top-2.5 text-slate-400" size={16} />
                      <input 
                        type="text" 
                        placeholder="Reference ID..."
                        className="bg-slate-50 border-none rounded-xl pl-10 pr-4 py-2.5 outline-none text-sm font-medium focus:ring-2 focus:ring-sky-100"
                      />
                   </div>
                   <button className="p-2.5 bg-slate-50 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors">
                     <Filter size={18} />
                   </button>
                </div>
             </div>

             <div className="overflow-x-auto">
               {isLoading ? (
                  <div className="p-20 flex flex-col items-center justify-center gap-3 text-slate-400">
                    <Loader2 className="animate-spin" size={32} />
                    <p className="font-bold uppercase tracking-widest text-xs">Synchronizing distribution data...</p>
                  </div>
               ) : (
                 <table className="w-full text-left">
                   <thead>
                     <tr className="bg-slate-50/50">
                       <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Shipment / ID</th>
                       <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Recipient</th>
                       <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Resources</th>
                       <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Date</th>
                       <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                       <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Portal</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50">
                     {distributions?.map((d: any) => (
                       <tr key={d.id} className="hover:bg-slate-50/50 transition-colors group">
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                  <Package size={16} />
                               </div>
                               <div>
                                  <p className="text-sm font-bold text-slate-700">{d.aidType.replace('_', ' ')}</p>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{d.distributionNumber}</p>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <p className="text-sm font-bold text-slate-700">{d.beneficiary?.fullName}</p>
                            <p className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">{d.beneficiary?.caseNumber}</p>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-2">
                               <span className="text-sm font-bold text-slate-700">x{d.quantity}</span>
                               {d.amountUsd && <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">${d.amountUsd}</span>}
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                               <Clock size={14} />
                               {new Date(d.distributionDate).toLocaleDateString()}
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <StatusBadge status={d.status} />
                         </td>
                         <td className="px-8 py-6 text-right">
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                               <button className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-all">
                                 <ExternalLink size={16} />
                               </button>
                               <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                                 <MoreVertical size={16} />
                               </button>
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
    </div>
  );
};
