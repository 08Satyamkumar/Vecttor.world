import React, { useState, useEffect } from 'react';
import { tracksData } from '../data/tracksData';
import { Terminal, CheckCircle2, Clock, Upload, ExternalLink, Building2, Globe2, AlertCircle, Sparkles, Send, FileCode } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function StudentWorkspace({ onOpenApply }) {
  const [activeCandidate, setActiveCandidate] = useState(null);
  const [searchId, setSearchId] = useState('');
  const [submission, setSubmission] = useState({
    githubUrl: '',
    liveUrl: '',
    demoUrl: '',
    notes: '',
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('vecttor_active_candidate');
      if (stored) {
        setActiveCandidate(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleLookup = (e) => {
    e.preventDefault();
    try {
      const allApps = JSON.parse(localStorage.getItem('vecttor_intern_apps') || '[]');
      const found = allApps.find(a => a.appId.toLowerCase() === searchId.trim().toLowerCase());
      if (found) {
        setActiveCandidate(found);
      } else {
        alert('Application ID not found. Please verify the ID or submit a new application.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleTaskSubmit = (e) => {
    e.preventDefault();
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const currentTrack = activeCandidate 
    ? tracksData.find(t => t.id === activeCandidate.trackId) || tracksData[0]
    : tracksData[0];

  return (
    <div className="py-20 md:py-28 bg-transparent border-t border-[#E8E2D9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-800/15 text-xs font-bold text-amber-900 mb-4 shadow-sm">
            <Terminal className="w-3.5 h-3.5 text-red-600" />
            <span>Candidate Portal & Task Submission</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-3">
            Candidate Workspace & <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Project Tracker</span>
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Track your recruitment stages, access sprint deliverables, submit project repositories, and manage your internship milestones.
          </p>
        </div>

        {/* Application ID Lookup Bar if no active candidate */}
        {!activeCandidate ? (
          <div className="max-w-xl mx-auto p-8 rounded-3xl bg-white/95 border border-[#E5DFD5] text-center shadow-xl shadow-amber-900/5 mb-12 backdrop-blur-sm">
            <div className="w-14 h-14 rounded-2xl bg-red-600/10 border border-red-600/20 text-red-600 flex items-center justify-center mx-auto mb-4">
              <Terminal className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-display font-bold text-slate-900 mb-2">
              Access Your Application Workspace
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Enter the unique Application ID provided during submission (e.g., VW-2026-INT-1234).
            </p>

            <form onSubmit={handleLookup} className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Enter Application ID (e.g., VW-2026-INT-1234)..."
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-sm outline-none focus:border-red-600 focus:bg-white transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white text-xs font-bold transition-all shadow-md shadow-red-500/25"
              >
                Access
              </button>
            </form>

            <div className="pt-4 border-t border-[#EFE8DE] text-xs text-slate-600 flex items-center justify-center gap-2">
              <span>Don't have an application ID yet?</span>
              <button onClick={() => onOpenApply(null)} className="text-red-600 font-bold hover:underline">
                Apply for 2026 Cohort →
              </button>
            </div>
          </div>
        ) : (
          /* Active Candidate Portal View */
          <div className="space-y-8">
            
            {/* Top Candidate Bar */}
            <div className="p-6 rounded-3xl bg-white/95 border border-[#E5DFD5] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg shadow-amber-900/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-600 to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-md">
                  {activeCandidate.fullName ? activeCandidate.fullName[0].toUpperCase() : 'V'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-display font-bold text-slate-900">{activeCandidate.fullName}</h3>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FAF7F2] text-slate-700 border border-[#E5DFD5]">
                      {activeCandidate.appId}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {currentTrack.title} · <span className="text-slate-800 font-bold">{activeCandidate.mode}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-600/20 text-amber-900 text-xs font-bold">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>{activeCandidate.status || 'Under Review by Mentors'}</span>
                </span>
                <button
                  onClick={() => setActiveCandidate(null)}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3.5 py-1.5 rounded-lg border border-[#E5DFD5] bg-white hover:bg-[#FAF7F2] transition-colors"
                >
                  Switch User
                </button>
              </div>
            </div>

            {/* Stepper Pipeline */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white/95 border border-[#E5DFD5] shadow-md">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">Recruitment & Sprint Milestones</h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { title: '1. Applied', status: 'completed', desc: 'Application Received' },
                  { title: '2. Review', status: 'current', desc: 'HR & Tech Evaluation' },
                  { title: '3. Interview', status: 'upcoming', desc: 'Google Meet / In-Office' },
                  { title: '4. Offer Letter', status: 'upcoming', desc: 'Official Issuance' },
                  { title: '5. Capstone & Cert', status: 'upcoming', desc: 'QR Verified Credential' },
                ].map((step, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] relative">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      {step.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                      {step.status === 'current' && <Clock className="w-4 h-4 text-amber-600 animate-pulse" />}
                      {step.status === 'upcoming' && <span className="w-4 h-4 rounded-full border border-slate-300 inline-block" />}
                      <span className={`text-xs font-bold ${step.status === 'current' ? 'text-amber-800' : 'text-slate-900'}`}>
                        {step.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* If Offline Mode: Show In-Office Reporting Pass */}
            {activeCandidate.mode?.includes('Offline') && (
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#FFFDF9] to-[#FAF7F2] border border-red-500/30 shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="w-5 h-5 text-red-600" />
                  <h4 className="text-base font-display font-bold text-slate-900">Offline In-Office Reporting Pass</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600 mt-4">
                  <div className="p-4 rounded-2xl bg-white border border-[#E5DFD5]">
                    <span className="text-slate-400 font-bold block mb-1">Office Location:</span>
                    <p className="text-slate-900 font-bold">Tower I, Gaur Yamuna City, Yamuna Expressway, Greater Noida - 203201</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-[#E5DFD5]">
                    <span className="text-slate-400 font-bold block mb-1">Work Timings:</span>
                    <p className="text-slate-900 font-bold">Monday to Friday: 9:00 AM – 7:00 PM IST</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-[#E5DFD5]">
                    <span className="text-slate-400 font-bold block mb-1">What to Bring:</span>
                    <p className="text-slate-900 font-bold">College ID Card, Personal Laptop, Govt ID Proof</p>
                  </div>
                </div>
              </div>
            )}

            {/* Task Deliverables & Submission Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Left: Track Milestones */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white/95 border border-[#E5DFD5] shadow-md">
                <h4 className="text-base font-display font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-red-600" />
                  <span>{currentTrack.title} Deliverables</span>
                </h4>
                <p className="text-xs text-slate-500 mb-6">Complete the weekly tasks and submit your production links below for mentor review.</p>

                <div className="space-y-4">
                  {currentTrack.deliverables.map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-red-600">{item.week}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-slate-700 font-bold border border-[#E5DFD5]">Mandatory</span>
                      </div>
                      <h5 className="text-sm font-bold text-slate-900 mb-1">{item.title}</h5>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Milestone Submission Form */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white/95 border border-[#E5DFD5] shadow-md">
                <h4 className="text-base font-display font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Upload className="w-4 h-4 text-emerald-600" />
                  <span>Submit Project for Code Review</span>
                </h4>
                <p className="text-xs text-slate-500 mb-6">Your code will be evaluated by senior engineering leads on git commit hygiene, architecture, and live deployment.</p>

                {submitSuccess && (
                  <div className="p-4 rounded-2xl bg-emerald-600/10 border border-emerald-600/30 text-emerald-800 text-xs flex items-center gap-2 mb-4 font-bold">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                    <span>Deliverable successfully logged! Mentor review will be updated within 24 hours.</span>
                  </div>
                )}

                <form onSubmit={handleTaskSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">GitHub Repository Link *</label>
                    <div className="relative">
                      <GithubIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="url"
                        required
                        placeholder="https://github.com/username/project-repo"
                        value={submission.githubUrl}
                        onChange={(e) => setSubmission({ ...submission, githubUrl: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-xs outline-none focus:border-red-600 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Live Deployment URL (Vercel / Netlify / Cloud) *</label>
                    <div className="relative">
                      <ExternalLink className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="url"
                        required
                        placeholder="https://your-project.vercel.app"
                        value={submission.liveUrl}
                        onChange={(e) => setSubmission({ ...submission, liveUrl: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-xs outline-none focus:border-red-600 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Loom / Video Walkthrough URL (Optional)</label>
                    <input
                      type="url"
                      placeholder="https://loom.com/share/..."
                      value={submission.demoUrl}
                      onChange={(e) => setSubmission({ ...submission, demoUrl: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-xs outline-none focus:border-red-600 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Architecture & Implementation Notes</label>
                    <textarea
                      rows={3}
                      placeholder="Mention the key architecture decisions, APIs used, and obstacles solved..."
                      value={submission.notes}
                      onChange={(e) => setSubmission({ ...submission, notes: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-xs outline-none focus:border-red-600 focus:bg-white transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white text-xs font-bold transition-all shadow-md shadow-red-500/20 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Sprint Deliverables</span>
                  </button>
                </form>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
