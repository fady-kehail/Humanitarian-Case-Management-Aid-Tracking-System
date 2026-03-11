import React from 'react';
import { 
  useDashboardSummary, 
  useDashboardTrends, 
  useDashboardPriority, 
  useDashboardAidType 
} from '../api/dashboard';
import { 
  Users, 
  Briefcase, 
  ShieldCheck, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  PieChart as PieChartIcon,
  Gift
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { clsx } from 'clsx';

const COLORS = ['#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7'];

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden group">
    <div className={clsx("absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 transition-transform group-hover:scale-110 duration-500", color)} />
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <div className={clsx("p-3 rounded-2xl", color, "bg-opacity-10")}>
          <Icon size={24} className={color.replace('bg-', 'text-')} />
        </div>
        {trend && (
          <div className={clsx(
            "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
            trend > 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
          )}>
            {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">{title}</p>
      <h3 className="text-4xl font-bold text-slate-800 mt-1">{value}</h3>
    </div>
  </div>
);

export const DashboardPage = () => {
  const { data: summary } = useDashboardSummary();
  const { data: trends } = useDashboardTrends();
  const { data: priorityData } = useDashboardPriority();
  const { data: aidData } = useDashboardAidType();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">System Overview</h1>
          <p className="text-slate-500 font-medium mt-1">Real-time humanitarian operations intelligence</p>
        </div>
        <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Updates Enabled</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Registered" 
          value={summary?.totalBeneficiaries || 0} 
          icon={Users} 
          trend={12} 
          color="bg-sky-500"
        />
        <StatCard 
          title="Active Cases" 
          value={summary?.activeCases || 0} 
          icon={Briefcase} 
          trend={-5} 
          color="bg-indigo-500"
        />
        <StatCard 
          title="High Priority" 
          value={summary?.highPriorityCount || 0} 
          icon={ShieldCheck} 
          trend={8} 
          color="bg-rose-500"
        />
        <StatCard 
          title="Monthly Support" 
          value={`$${(summary?.aidDistributedThisMonth || 0).toLocaleString()}`} 
          icon={Activity} 
          trend={24} 
          color="bg-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                 <TrendingUp size={20} />
               </div>
               <h3 className="font-bold text-slate-800 text-lg">Registration Trends</h3>
             </div>
             <select className="bg-slate-50 border-none rounded-xl text-xs font-bold uppercase tracking-widest px-4 py-2 outline-none">
               <option>Last 6 Months</option>
               <option>Year to Date</option>
             </select>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends || []}>
                <defs>
                  <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  itemStyle={{fontWeight: 600, fontSize: 12}}
                />
                <Area 
                  type="monotone" 
                  dataKey="registrations" 
                  stroke="#6366f1" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorReg)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center text-sky-600">
              <PieChartIcon size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-lg">Priority Mix</h3>
          </div>
          
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="_count._all"
                  nameKey="priority"
                >
                  {(priorityData || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <Gift size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-lg">Aid Distribution by Type</h3>
          </div>
          
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aidData || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="aidType" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} 
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar 
                  dataKey="_count._all" 
                  fill="#10b981" 
                  radius={[8, 8, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
      </div>
    </div>
  );
};
