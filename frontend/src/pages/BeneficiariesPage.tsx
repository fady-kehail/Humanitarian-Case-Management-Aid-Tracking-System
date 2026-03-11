import React, { useState } from 'react';
import { useBeneficiaries, useCreateBeneficiary } from '../api/beneficiaries';
import { 
  Plus, 
  Search, 
  Filter, 
  UserPlus, 
  MoreVertical, 
  ExternalLink,
  Phone,
  MapPin,
  Calendar,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { clsx } from 'clsx';
import { Priority } from '../types';

const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const styles = {
    [Priority.LOW]: 'bg-slate-100 text-slate-600',
    [Priority.MEDIUM]: 'bg-sky-100 text-sky-600',
    [Priority.HIGH]: 'bg-indigo-100 text-indigo-600',
    [Priority.CRITICAL]: 'bg-rose-100 text-rose-600',
  };

  return (
    <span className={clsx("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", styles[priority])}>
      {priority}
    </span>
  );
};

export const BeneficiariesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: beneficiaries, isLoading } = useBeneficiaries({ search: searchTerm });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Population Registry</h1>
          <p className="text-slate-500 font-medium mt-1">Manage and monitor relief beneficiaries</p>
        </div>
        <button className="bg-sky-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-sky-700 active:scale-[0.98] transition-all shadow-xl shadow-sky-100">
          <UserPlus size={20} />
          Register Beneficiary
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, ID or phone..."
              className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-4 py-3.5 focus:ring-4 focus:ring-sky-50 outline-none transition-all font-medium text-slate-600"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
             <button className="p-3 bg-slate-50 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors">
               <Filter size={20} />
             </button>
             <button className="px-4 py-2.5 bg-slate-50 rounded-xl text-slate-600 text-sm font-bold hover:bg-slate-100 transition-colors">
               Export CSV
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-20 flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="animate-spin" size={32} />
              <p className="font-bold uppercase tracking-widest text-xs">Loading population data...</p>
            </div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">ID & Name</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Location</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Risk Level</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Score</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {beneficiaries?.map((b: any) => (
                  <tr key={b.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 font-bold text-lg">
                          {b.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{b.fullName}</p>
                          <p className="text-xs font-bold text-sky-600 uppercase tracking-wider mt-0.5">{b.caseNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                          <MapPin size={14} className="text-slate-400" />
                          {b.city}, {b.region}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                          <Phone size={14} />
                          {b.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <PriorityBadge priority={b.priority} />
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                         <div className="flex-1 h-2 w-16 bg-slate-100 rounded-full overflow-hidden">
                           <div 
                             className={clsx(
                               "h-full rounded-full transition-all duration-1000",
                               b.vulnerabilityScore > 75 ? "bg-rose-500" : 
                               b.vulnerabilityScore > 50 ? "bg-indigo-500" : "bg-sky-500"
                             )}
                             style={{ width: `${b.vulnerabilityScore}%` }}
                           />
                         </div>
                         <span className="text-xs font-bold text-slate-500">{b.vulnerabilityScore}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-2.5 text-slate-400 hover:text-sky-600 transition-colors">
                           <ExternalLink size={18} />
                         </button>
                         <button className="p-2.5 text-slate-400 hover:text-slate-600 transition-colors">
                           <MoreVertical size={18} />
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="p-8 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Showing {beneficiaries?.length || 0} Records</p>
            <div className="flex gap-2">
               <button className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-400 text-xs font-bold cursor-not-allowed">Previous</button>
               <button className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-sky-50 hover:border-sky-100 transition-colors">Next</button>
            </div>
        </div>
      </div>
    </div>
  );
};
