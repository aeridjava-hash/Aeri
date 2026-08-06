import React, { useState } from 'react';
import { User } from '../types';
import { ShieldAlert, UserCheck, Lock, User as UserIcon, Eye, EyeOff, KeyRound, Sparkles, Check } from 'lucide-react';

interface LoginScreenProps {
  users: User[];
  onLogin: (user: User) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ users, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showDemoList, setShowDemoList] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Username dan Password wajib diisi.');
      return;
    }

    const foundUser = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (!foundUser) {
      setErrorMsg('Username tidak ditemukan dalam sistem.');
      return;
    }

    if (foundUser.password && foundUser.password !== password) {
      setErrorMsg('Password yang Anda masukkan salah.');
      return;
    }

    onLogin(foundUser);
  };

  const handleSelectDemoUser = (user: User) => {
    setUsername(user.username);
    setPassword(user.password || 'super123');
    setErrorMsg('');
  };

  const supervisiUsers = users.filter((u) => u.role === 'supervisi');
  const stafUsers = users.filter((u) => u.role === 'staf');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full z-10 space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-2xl shadow-xl shadow-blue-500/20 ring-1 ring-white/20">
            <ShieldAlert className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              Sistem Temuan Supervisi
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Silakan login dengan Username & Password Akun Anda
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 border border-slate-700/80 shadow-2xl space-y-5">
          {errorMsg && (
            <div className="p-3 bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs font-medium rounded-xl flex items-center gap-2 animate-shake">
              <KeyRound className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <UserIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Contoh: spv_budi atau staf_rian"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-900/80 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password..."
                  className="w-full pl-9 pr-10 py-2.5 bg-slate-900/80 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/25 transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Masuk Ke Sistem</span>
            </button>
          </form>

          {/* Quick Credential Guide / Demo Accounts toggle */}
          <div className="pt-2 border-t border-slate-700/60">
            <button
              type="button"
              onClick={() => setShowDemoList(!showDemoList)}
              className="w-full py-1.5 px-3 bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-medium flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Daftar Akun Penguji (Klik untuk isi cepat)
              </span>
              <span className="text-[10px] text-slate-400">{showDemoList ? 'Sembunyikan' : 'Tampilkan'}</span>
            </button>

            {showDemoList && (
              <div className="mt-3 space-y-3 bg-slate-900/60 p-3 rounded-xl border border-slate-700/60 max-h-60 overflow-y-auto">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-300 mb-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Akun Supervisi (Pass: super123)</span>
                  </div>
                  <div className="space-y-1">
                    {supervisiUsers.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleSelectDemoUser(u)}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-900/40 border border-slate-700/50 hover:border-indigo-500/50 text-xs flex items-center justify-between transition-all group"
                      >
                        <div>
                          <p className="font-semibold text-slate-200 group-hover:text-indigo-200">{u.fullName}</p>
                          <p className="text-[10px] text-slate-400 font-mono">User: {u.username} • {u.departemen}</p>
                        </div>
                        {username === u.username && <Check className="w-4 h-4 text-emerald-400" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Akun Staf (Pass: staf123)</span>
                  </div>
                  <div className="space-y-1">
                    {stafUsers.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleSelectDemoUser(u)}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-900/40 border border-slate-700/50 hover:border-emerald-500/50 text-xs flex items-center justify-between transition-all group"
                      >
                        <div>
                          <p className="font-semibold text-slate-200 group-hover:text-emerald-200">{u.fullName}</p>
                          <p className="text-[10px] text-slate-400 font-mono">User: {u.username} • {u.jabatan}</p>
                        </div>
                        {username === u.username && <Check className="w-4 h-4 text-emerald-400" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Security Footer Note */}
        <p className="text-center text-[11px] text-slate-500">
          Sistem Pengamanan Temuan Harian Supervisi & Clarification System v1.0
        </p>
      </div>
    </div>
  );
};
