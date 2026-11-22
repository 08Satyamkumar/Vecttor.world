import React, { useState } from 'react';
import { ShieldCheck, Award, ArrowRight, Menu, X, Terminal, Briefcase, CheckCircle2 } from 'lucide-react';

export default function Navbar({ onOpenApply, activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#E8E2D9] shadow-sm">
      {/* Top Govt & Official Badge Bar */}
      <div className="bg-gradient-to-r from-[#F7F3EB] via-[#FAF7F2] to-[#F7F3EB] py-1.5 px-4 text-xs border-b border-[#E8E2D9] text-slate-600">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600/10 text-emerald-800 border border-emerald-600/20">
              OFFICIAL
            </span>
            <span className="hidden sm:inline font-medium text-slate-700">Ministry of MSME Recognized (UDYAM-UP-28-0251434) · AICTE National Internship Employer</span>
            <span className="sm:hidden font-medium text-slate-700">MSME & AICTE Recognized</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-600">HQ: Greater Noida, Delhi NCR</span>
            <span className="hidden md:inline text-emerald-700 font-semibold">● 2026 Cohort Applications Active</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3.5">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-[#E2D8CC] p-1.5 flex items-center justify-center shadow-md group-hover:border-[#FF1F1F]/60 transition-all">
              <img 
                src="/AICTE_UPLOAD_LOGO_OFFICIAL.jpg" 
                alt="Vecttor World Logo" 
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
                  VECTTOR<span className="text-[#FF1F1F]">.WORLD</span>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F4EFE6] text-slate-700 border border-[#E0D7C8]">
                  INTERN
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Enterprise Internship & Talent Incubator
              </p>
            </div>
          </a>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F5F0E8]/90 border border-[#E3DBD0] rounded-full p-1.5 shadow-inner">
          <button
            onClick={() => setActiveTab('tracks')}
            className={`px-4 py-2 text-xs font-bold rounded-full transition-all ${
              activeTab === 'tracks'
                ? 'bg-[#FF1F1F] text-white shadow-md shadow-red-500/20'
                : 'text-slate-700 hover:text-slate-950 hover:bg-white/80'
            }`}
          >
            Tracks & Roles
          </button>
          <button
            onClick={() => setActiveTab('workspace')}
            className={`px-4 py-2 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
              activeTab === 'workspace'
                ? 'bg-[#FF1F1F] text-white shadow-md shadow-red-500/20'
                : 'text-slate-700 hover:text-slate-950 hover:bg-white/80'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" /> Candidate Workspace
          </button>
          <button
            onClick={() => setActiveTab('verify')}
            className={`px-4 py-2 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
              activeTab === 'verify'
                ? 'bg-[#FF1F1F] text-white shadow-md shadow-red-500/20'
                : 'text-slate-700 hover:text-slate-950 hover:bg-white/80'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Verify Certificate
          </button>
          <button
            onClick={() => setActiveTab('institutional')}
            className={`px-4 py-2 text-xs font-bold rounded-full transition-all ${
              activeTab === 'institutional'
                ? 'bg-[#FF1F1F] text-white shadow-md shadow-red-500/20'
                : 'text-slate-700 hover:text-slate-950 hover:bg-white/80'
            }`}
          >
            College / TPO Cell
          </button>
        </nav>

        {/* CTA Button & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenApply(null)}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white text-xs sm:text-sm font-bold tracking-wide shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Apply for 2026 Cohort</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-white border border-[#E2D8CC] text-slate-700 hover:text-slate-950 shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E8E2D9] px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => { setActiveTab('tracks'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold ${
              activeTab === 'tracks' ? 'bg-[#FF1F1F] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            Explore Tracks & Roles
          </button>
          <button
            onClick={() => { setActiveTab('workspace'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 ${
              activeTab === 'workspace' ? 'bg-[#FF1F1F] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Terminal className="w-4 h-4" /> Candidate Workspace & Tasks
          </button>
          <button
            onClick={() => { setActiveTab('verify'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 ${
              activeTab === 'verify' ? 'bg-[#FF1F1F] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Verify Certificate (QR)
          </button>
          <button
            onClick={() => { setActiveTab('institutional'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold ${
              activeTab === 'institutional' ? 'bg-[#FF1F1F] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            College / TPO Partnership
          </button>

          <button
            onClick={() => { onOpenApply(null); setMobileMenuOpen(false); }}
            className="w-full mt-2 py-3 rounded-lg bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-500/25"
          >
            <span>Apply for 2026 Cohort</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
