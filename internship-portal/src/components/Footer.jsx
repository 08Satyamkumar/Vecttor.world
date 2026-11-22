import React from 'react';
import { ShieldCheck, MapPin, Phone, Mail, Globe, ArrowUpRight, Award, Building2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#E8E2D9] bg-[#FAF7F2] text-slate-600 text-xs">
      {/* Top Banner: Verification credentials */}
      <div className="border-b border-[#E8E2D9] bg-[#F4EFE6]/70 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
            <span className="text-slate-900 font-bold">Govt. Recognized MSME Enterprise</span>
            <span className="hidden sm:inline text-slate-400">|</span>
            <span className="font-mono text-slate-700 font-bold">UDYAM-UP-28-0251434</span>
          </div>
          <div className="flex items-center gap-4 text-slate-500 font-medium">
            <span>AICTE Internship Alignment</span>
            <span>•</span>
            <span>Greater Noida HQ Offline Facility</span>
            <span>•</span>
            <span>ISO Compliant Verification</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-red-500/25">
              V
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-slate-900 font-display">VECTTOR WORLD</span>
              <span className="text-[10px] block font-mono text-red-600 font-bold tracking-widest uppercase">TECHNOLOGIES • CAREERS</span>
            </div>
          </div>

          <p className="text-slate-600 text-xs leading-relaxed max-w-sm">
            Empowering India's next generation of software engineers through production-level engineering internships, real-world AI voice pipelines, and rigorous industry mentorship.
          </p>

          <div className="space-y-2 pt-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">
                LKM, Gaur Yamuna City, Yamuna Expressway, Greater Noida, Uttar Pradesh 203201
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-red-600 shrink-0" />
              <a href="tel:+919973798413" className="text-slate-700 hover:text-red-600 font-bold transition-colors">
                +91 99737 98413
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-red-600 shrink-0" />
              <a href="mailto:contact@vecttor.world" className="text-slate-700 hover:text-red-600 font-bold transition-colors">
                contact@vecttor.world
              </a>
            </div>
          </div>
        </div>

        {/* Specialized Tracks */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">Engineering Tracks</h4>
          <ul className="space-y-2.5">
            <li><a href="#tracks" className="hover:text-red-600 transition-colors">AI Voice & Autonomous LLMs</a></li>
            <li><a href="#tracks" className="hover:text-red-600 transition-colors">Full-Stack SaaS & Cloud</a></li>
            <li><a href="#tracks" className="hover:text-red-600 transition-colors">Python Automation & ML</a></li>
            <li><a href="#tracks" className="hover:text-red-600 transition-colors">Frontend & UI/UX Systems</a></li>
            <li><a href="#tracks" className="hover:text-red-600 transition-colors">Technical SEO & Growth Ops</a></li>
          </ul>
        </div>

        {/* Candidate & Portal Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">Internship Portal</h4>
          <ul className="space-y-2.5">
            <li><a href="#workspace" className="hover:text-red-600 transition-colors">Student Application Status</a></li>
            <li><a href="#workspace" className="hover:text-red-600 transition-colors">Submit Capstone Project</a></li>
            <li><a href="#verify" className="hover:text-red-600 transition-colors">Verify Official Certificate</a></li>
            <li><a href="#colleges" className="hover:text-red-600 transition-colors">College & TPO MoU Request</a></li>
            <li><a href="#faqs" className="hover:text-red-600 transition-colors">Internship Guidelines & FAQs</a></li>
          </ul>
        </div>

        {/* Corporate Trust */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">Corporate Office</h4>
          <div className="p-4 rounded-2xl bg-white border border-[#E5DFD5] space-y-2 shadow-sm">
            <p className="text-slate-900 font-bold text-xs">Vecttor World HQ</p>
            <p className="text-[11px] text-slate-500 leading-normal">
              Operating hours: 9:00 AM - 7:00 PM IST (Mon - Sat). Student candidate reporting allowed with authorized Gate Pass.
            </p>
            <a
              href="https://vecttor.world"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-red-600 hover:text-red-700 font-bold pt-1"
            >
              Main Company Website <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-[#E8E2D9] py-6 px-4 sm:px-6 lg:px-8 bg-[#F4EFE6]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-[11px] text-slate-500 font-medium">
          <p>© 2026 Vecttor World Technologies. All rights reserved. Government Recognized MSME Entity.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-800 cursor-pointer">Candidate Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-800 cursor-pointer">Academic Integrity Terms</span>
            <span>•</span>
            <span className="hover:text-slate-800 cursor-pointer">Non-Disclosure Agreement (NDA)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
