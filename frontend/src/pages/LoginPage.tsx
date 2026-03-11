import React, { useState } from 'react';
import { useLogin } from '../api/auth';
import { useAuthStore } from '../store/authStore';
import { Mail, Lock, Shield, ArrowRight, Loader2 } from 'lucide-react';

export const LoginPage = () => {
  const { mutate: login, isPending, error } = useLogin();
  const { accessToken } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // If already logged in, navigate to dashboard
  if (accessToken) {
    window.location.href = '/';
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ email, password }, {
      onSuccess: () => {
        window.location.href = '/';
      }
    });
  };

  const handleDemoLogin = () => {
    login({ email: 'demo@ngo.org', password: 'Admin@1234' }, {
      onSuccess: () => {
        window.location.href = '/';
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="max-w-md w-full animate-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-sky-100 overflow-hidden border border-white">
          <div className="bg-sky-600 p-10 text-white relative h-48 flex flex-col justify-end">
            <div className="absolute top-8 right-8 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-pulse" />
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-sky-400/20 rounded-full blur-3xl" />
            <div className="relative">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4 border border-white/30">
                <Shield size={24} className="text-white" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Humanity</h1>
              <p className="text-sky-100 text-sm font-medium">Case Management &amp; Aid Tracking</p>
            </div>
          </div>

          <div className="p-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-8">Sign In</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block ml-1">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@organization.org"
                    className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl pl-12 pr-4 py-3.5 focus:ring-4 focus:ring-sky-100 focus:border-sky-500 outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block ml-1">Security Key</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 text-slate-400" size={18} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl pl-12 pr-4 py-3.5 focus:ring-4 focus:ring-sky-100 focus:border-sky-500 outline-none transition-all font-medium"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                    <Lock size={12} />
                  </div>
                  {(error as any).response?.data?.message || (error as any).message || 'Authentication failed. Please check credentials.'}
                </div>
              )}

              <div className="space-y-4">
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-sky-600 text-white rounded-2xl py-4 font-bold text-lg hover:bg-sky-700 active:scale-[0.98] transition-all shadow-xl shadow-sky-100 flex items-center justify-center gap-3 group disabled:opacity-70"
                >
                  {isPending ? (
                    <Loader2 className="animate-spin" size={24} />
                  ) : (
                    <>
                      Authorize Access
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-4 text-slate-500 font-bold tracking-widest">or</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDemoLogin}
                  disabled={isPending}
                  className="w-full bg-white text-sky-600 border-2 border-sky-100 rounded-2xl py-4 font-bold text-lg hover:bg-sky-50 hover:border-sky-200 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {isPending ? <Loader2 className="animate-spin" size={24} /> : 'Explore with Demo Account'}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-slate-400 text-xs font-medium uppercase tracking-widest">
              Restricted to Authorized Personnel Only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
