import React from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="min-h-screen bg-[#090a0f] text-slate-200 flex items-center justify-center px-4 relative overflow-hidden selection:bg-cyan-500/30">
      
      {/* Decorative background ambient glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[450px] h-[450px] bg-cyan-500/[0.07] rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] bg-indigo-500/[0.07] rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Card Container */}
      <div className="w-full max-w-[420px] bg-[#12151d]/70 backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8 sm:p-10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] relative z-10 transition-all duration-500 hover:border-white/[0.15] hover:shadow-[0_30px_60px_-12px_rgba(6,182,212,0.12)]">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="relative group mb-5">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
            <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#1a1e29] border border-white/[0.08] shadow-inner text-2xl transition-transform duration-500 group-hover:scale-105">
              👋
            </div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
            Welcome Back
          </h1>
          <p className="mt-1.5 text-sm text-slate-400 font-medium tracking-wide">
            Sign in to manage your team's tasks
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-5" action="#" method="POST">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-2.5 px-1" htmlFor="email">
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-3.5 bg-[#161a25]/60 border border-white/[0.06] rounded-2xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 hover:border-white/[0.12] hover:bg-[#1a1e2c]/50 transition-all duration-300"
                placeholder="name@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-2.5 px-1" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-4 py-3.5 bg-[#161a25]/60 border border-white/[0.06] rounded-2xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 hover:border-white/[0.12] hover:bg-[#1a1e2c]/50 transition-all duration-300"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs px-1">
            <label className="flex items-center text-slate-400 hover:text-slate-200 cursor-pointer transition-colors">
              <input type="checkbox" className="rounded border-slate-700 text-cyan-500 focus:ring-0 bg-[#161a25] mr-2" />
              Remember me
            </label>
            <a href="#" className="font-medium text-slate-500 hover:text-cyan-400 transition-colors duration-300">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-2xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-400 hover:brightness-110 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] active:scale-[0.99] transition-all duration-300"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-xs text-slate-500 mt-8 pt-5 border-t border-white/[0.04]">
          Don't have an account?{' '}
          <Link to="/signup" className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}