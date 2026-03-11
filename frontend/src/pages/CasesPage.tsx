import React, { useState } from 'react';
import { useCases } from '../api/cases';
import { 
  Plus, 
  Search, 
  Filter, 
  Briefcase, 
  Clock, 
  User, 
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { clsx } from 'clsx';
import { CaseStatus, Priority } from '../types';

const StatusBadge = ({ status }: { status: CaseStatus }) => {
  const styles = {
    [CaseStatus.OPEN]: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    [CaseStatus.IN_PROGRESS]: 'bg-sky-50 text-sky-600 border-sky-100',
    [CaseStatus.PENDING_AID]: 'bg-amber-50 text-amber-600 border-amber-100',
    [CaseStatus.RESOLVED]: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    [CaseStatus.CLOSED]: 'bg-slate-100 text-slate-500 border-slate-200',
  };

  return (
    <span className={clsx("px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-wider border", styles[status])}>
      {status.replace('_', ' ')}
    </span>
  );
};

export const CasesPage = () => {
  const [filter, setFilter] = useState({ status: '' });
  const { data: cases, isLoading } = useCases(filter);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Active Cases</h1>
          <p className="text-slate-500 font-medium mt-1">Track and resolve humanitarian assistance requests</p>
        </div>
        <button className="bg-sky-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-sky-700 shadow-xl shadow-sky-100">
          <Plus size={20} />
          New Case Record
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
         {Object.values(CaseStatus).map((status) => (
           <button 
             key={status}
             onClick={() => setFilter(prev => ({ ...prev, status: prev.status === status ? '' : status }))}
             className={clsx(
               "px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all border-2",
               filter.status === status 
                ? "bg-slate-800 text-white border-slate-800 shadow-xl shadow-slate-200" 
                : "bg-white text-slate-500 border-white hover:border-slate-100"
             )}
           >
             {status.replace('_', ' ')}
           </button>
         ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
          <div className="bg-white rounded-[2rem] p-20 flex flex-col items-center justify-center gap-3 text-slate-400 border border-slate-100">
            <Loader2 className="animate-spin" size={32} />
            <p className="font-bold uppercase tracking-widest text-xs">Accessing field records...</p>
          </div>
        ) : cases?.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-20 flex flex-col items-center justify-center gap-4 text-slate-400 border border-slate-100 italic">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
              <CheckCircle2 size={32} />
            </div>
            <p>No cases found matching the criteria.</p>
          </div>
        ) : (
          cases?.map((c: any) => (
            <div key={c.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 hover:border-sky-200 transition-all group relative overflow-hidden">
              <div className={clsx(
                "absolute top-0 left-0 w-2 h-full",
                c.priority === Priority.HIGH || c.priority === Priority.CRITICAL ? "bg-rose-500" : "bg-sky-500"
              )} />
              
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-lg">{c.caseNumber}</span>
                    <StatusBadge status={c.status} />
                    <span className={clsx(
                      "text-[10px] font-black uppercase px-2 py-0.5 rounded border-2",
                      c.priority === Priority.CRITICAL ? "text-rose-600 border-rose-100" : "text-slate-400 border-slate-100"
                    )}>{c.priority}</span>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{c.beneficiary?.fullName}</h3>
                    <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">{c.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                      <User size={14} />
                      Assignee: <span className="text-slate-600">{c.assignedTo?.fullName || 'Unassigned'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                      <Clock size={14} />
                      Modified: <span className="text-slate-600">{new Date(c.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                   <div className="text-right hidden sm:block">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Case Type</p>
                      <p className="font-bold text-slate-700">{c.type.replace('_', ' ')}</p>
                   </div>
                   <button className="bg-slate-50 p-4 rounded-2xl text-slate-400 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-inner">
                      <ChevronRight size={24} />
                   </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
