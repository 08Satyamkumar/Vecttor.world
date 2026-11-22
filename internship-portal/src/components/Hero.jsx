import React from 'react';
import { ArrowRight, Sparkles, Building2, Globe2, ShieldCheck, Cpu, Code2, Users2, Award } from 'lucide-react';

export default function Hero({ onOpenApply, onExploreTracks }) {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Background Luxury Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-amber-200/40 via-rose-200/30 to-amber-100/20 blur-[130px] pointer-events-none rounded-full" />
      
      {/* Architectural Fine Lining Pattern Overlay */}
      <div className="absolute inset-0 lining-pattern opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Floating Pill Badge */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-[#E5DDD0] shadow-sm text-xs text-slate-700">
            <span className="flex h-2 w-2 rounded-full bg-[#FF1F1F] animate-pulse" />
            <span className="font-bold text-slate-900">2026 National Cohort Open</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-600">Engineering & Tech Students</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-600/10 border border-emerald-600/25 text-emerald-800 text-xs font-bold shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Govt. MSME & AICTE Portal Verified</span>
          </div>
        </div>

        {/* Main Punchy Heading */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.18] mb-6">
            Shape The Autonomous Era. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 bg-clip-text text-transparent">
              Engineer Real-World AI Systems.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto">
            A premier industry immersion program by <strong className="text-slate-900 font-bold">Vecttor World Technologies</strong>. 
            Build production-grade AI voice agents, scalable Next.js web applications, and autonomous workflow engines. Choose between flexible Online immersion or In-Person engineering at our Greater Noida HQ.
          </p>
        </div>

        {/* Dual Mode Switch Showcase (Online vs Offline) */}
        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/90 border border-[#E5DFD5] shadow-sm backdrop-blur-sm hover:border-[#D5CABE] transition-all">
            <div className="w-11 h-11 rounded-xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center text-blue-700 shrink-0">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Mode 1: Online (Virtual)</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Pan-India Remote with weekly code reviews & sprint demos.</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/90 border border-[#E5DFD5] shadow-sm backdrop-blur-sm hover:border-[#D5CABE] transition-all">
            <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Mode 2: Offline (In-Office)</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">At Gaur Yamuna City, Greater Noida HQ (Mon–Fri 9 AM – 7 PM).</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => onOpenApply(null)}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#FF1F1F] via-[#E11D48] to-[#be123c] hover:from-[#E11D48] hover:to-[#9f1239] text-white font-bold text-sm sm:text-base tracking-wide shadow-xl shadow-red-500/25 hover:shadow-red-500/40 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2.5"
          >
            <span>Apply For 2026 Cohort</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onExploreTracks}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-white hover:bg-[#FAF7F2] border border-[#DDD5C7] text-slate-800 hover:text-slate-950 font-bold text-sm sm:text-base transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <Cpu className="w-4 h-4 text-red-600" />
            <span>Explore 5 Technical Tracks</span>
          </button>
        </div>

        {/* Metrics Grid in Porcelain White & Warm Cream */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-white/95 border border-[#E2D8CC] shadow-xl shadow-amber-900/5 backdrop-blur-md">
          <div className="p-3 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <Code2 className="w-4 h-4 text-[#FF1F1F]" />
              <span className="text-2xl sm:text-3xl font-display font-black text-slate-900">5 Tracks</span>
            </div>
            <p className="text-xs text-slate-600">AI Voice, Full-Stack, Python, UI/UX, SEO</p>
          </div>

          <div className="p-3 text-center sm:text-left border-t sm:border-t-0 sm:border-l border-[#EBE3D7]">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <Award className="w-4 h-4 text-emerald-600" />
              <span className="text-2xl sm:text-3xl font-display font-black text-slate-900">100% Free</span>
            </div>
            <p className="text-xs text-slate-600">AICTE Ethics Compliant. Zero Student Fee.</p>
          </div>

          <div className="p-3 text-center sm:text-left border-t lg:border-t-0 lg:border-l border-[#EBE3D7]">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span className="text-2xl sm:text-3xl font-display font-black text-slate-900">QR Verified</span>
            </div>
            <p className="text-xs text-slate-600">Official Certificate & LOR for College Credit</p>
          </div>

          <div className="p-3 text-center sm:text-left border-t lg:border-t-0 lg:border-l border-[#EBE3D7]">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <Users2 className="w-4 h-4 text-amber-600" />
              <span className="text-2xl sm:text-3xl font-display font-black text-slate-900">Mentorship</span>
            </div>
            <p className="text-xs text-slate-600">Direct Code Reviews with Senior Engineers</p>
          </div>
        </div>

      </div>
    </section>
  );
}
