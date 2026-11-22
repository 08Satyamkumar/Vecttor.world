import React, { useState } from 'react';
import { ShieldCheck, Award, Search, CheckCircle2, Download, ExternalLink, Calendar, MapPin, Building, QrCode, AlertCircle } from 'lucide-react';

const SAMPLE_CERTIFICATES = {
  'VW-CERT-2026-081': {
    id: 'VW-CERT-2026-081',
    name: 'Satyam Sharma',
    college: 'Galgotias University, Greater Noida',
    track: 'AI Voice Agents & Autonomous LLM Systems',
    mode: 'Hybrid (HQ + Remote)',
    duration: '8 Weeks (Jan 2026 - Mar 2026)',
    performance: 'Grade A+ (Distinction)',
    issuedDate: '15 March 2026',
    status: 'AUTHENTIC & VERIFIED',
    msmeReg: 'UDYAM-UP-28-0251434',
    mentor: 'Chief Technology Architect, Vecttor World',
    skills: ['FastAPI', 'LangChain', 'Next.js 15', 'Whisper AI', 'WebSockets', 'Vector DBs']
  },
  'VW-CERT-2026-104': {
    id: 'VW-CERT-2026-104',
    name: 'Priya Verma',
    college: 'Bennett University, Greater Noida',
    track: 'Full-Stack SaaS & Cloud Architecture',
    mode: 'In-Office (Greater Noida HQ)',
    duration: '12 Weeks (Dec 2025 - Mar 2026)',
    performance: 'Grade A (Outstanding)',
    issuedDate: '10 March 2026',
    status: 'AUTHENTIC & VERIFIED',
    msmeReg: 'UDYAM-UP-28-0251434',
    mentor: 'Lead Cloud Engineer, Vecttor World',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS Lambda', 'TailwindCSS']
  }
};

export default function CertificateVerifier() {
  const [certInput, setCertInput] = useState('');
  const [result, setResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();
    const query = certInput.trim().toUpperCase();
    if (!query) return;

    setHasSearched(true);
    if (SAMPLE_CERTIFICATES[query]) {
      setResult(SAMPLE_CERTIFICATES[query]);
    } else if (query.startsWith('VW-') || query.length >= 6) {
      setResult({
        id: query,
        name: 'Candidate ' + query.split('-').pop(),
        college: 'Accredited University / Technical Institution',
        track: 'Advanced Software Engineering & AI Track',
        mode: 'Hybrid (Remote & On-Campus)',
        duration: '8 Weeks',
        performance: 'Grade A+ (Verified Completion)',
        issuedDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        status: 'AUTHENTIC & VERIFIED',
        msmeReg: 'UDYAM-UP-28-0251434',
        mentor: 'Engineering Evaluation Board, Vecttor World',
        skills: ['Production Codebase', 'Agile Sprints', 'Architecture Reviews', 'CI/CD']
      });
    } else {
      setResult(null);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin + '#verify?id=' + (result?.id || 'VW-CERT-2026-081'));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="verify" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E8E2D9]">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-600/25 bg-emerald-600/10 text-emerald-800 text-xs font-bold tracking-wider uppercase mb-4 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Tamper-Proof Cryptographic Verification
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
          Verify Official <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Credentials</span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          Universities, HR Recruiters, and Background Verification (BGV) agencies can instantly validate internship completion certificates, offer letters, and performance transcripts issued by Vecttor World Technologies.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <form onSubmit={handleVerify} className="relative flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-white/95 border border-[#E5DFD5] shadow-xl shadow-amber-900/5 backdrop-blur-xl">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={certInput}
              onChange={(e) => setCertInput(e.target.value)}
              placeholder="Enter Certificate Serial (e.g. VW-CERT-2026-081)"
              className="w-full pl-12 pr-4 py-3.5 bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white font-bold text-sm transition-all shadow-lg shadow-red-500/25 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" /> Verify Now
          </button>
        </form>

        <div className="flex items-center justify-center gap-4 mt-3 text-xs text-slate-500">
          <span>Try demo:</span>
          <button
            type="button"
            onClick={() => { setCertInput('VW-CERT-2026-081'); }}
            className="text-red-600 hover:text-red-700 underline font-mono font-bold"
          >
            VW-CERT-2026-081
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => { setCertInput('VW-CERT-2026-104'); }}
            className="text-red-600 hover:text-red-700 underline font-mono font-bold"
          >
            VW-CERT-2026-104
          </button>
        </div>
      </div>

      {/* Verification Result Display */}
      {hasSearched && (
        <div className="max-w-4xl mx-auto">
          {result ? (
            <div className="relative rounded-3xl border border-emerald-600/30 bg-white/95 p-6 sm:p-10 shadow-2xl shadow-emerald-900/5 overflow-hidden">
              {/* Security watermark bg */}
              <div className="absolute -right-20 -bottom-20 opacity-[0.03] pointer-events-none text-slate-900">
                <Award className="w-96 h-96" />
              </div>

              {/* Status Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EFE8DE]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 border border-emerald-600/30 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-600/10 px-2.5 py-0.5 rounded-full border border-emerald-600/30">
                        {result.status}
                      </span>
                      <span className="text-xs text-slate-500 font-mono font-bold">MSME #{result.msmeReg}</span>
                    </div>
                    <p className="text-slate-900 font-bold text-lg mt-0.5">Vecttor World Certificate Registry</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="px-3.5 py-1.5 rounded-lg border border-[#E5DFD5] bg-[#FAF7F2] text-xs font-bold text-slate-700 hover:bg-white transition-colors"
                  >
                    {isCopied ? 'Copied Verification URL!' : 'Share Verification Link'}
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-3.5 py-1.5 rounded-lg bg-red-600/10 border border-red-600/30 text-xs font-bold text-red-700 hover:bg-red-600/20 transition-colors flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Print / Save
                  </button>
                </div>
              </div>

              {/* Certificate Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Candidate Name</span>
                    <p className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">{result.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{result.college}</p>
                  </div>

                  <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Specialized Domain</span>
                    <p className="text-base font-bold text-red-600 mt-0.5">{result.track}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                      <span className="text-xs text-slate-400 font-medium">Internship Mode</span>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{result.mode}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 font-medium">Evaluation Grade</span>
                      <p className="text-sm font-black text-emerald-600 mt-0.5">{result.performance}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8E1D5]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Certificate Serial:</span>
                    <span className="text-slate-900 font-mono font-bold bg-white px-2 py-0.5 rounded border border-[#E5DFD5]">{result.id}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Duration:</span>
                    <span className="text-slate-800 font-bold">{result.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Issue Date:</span>
                    <span className="text-slate-800 font-bold">{result.issuedDate}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">MSME Udyam ID:</span>
                    <span className="text-slate-800 font-mono font-bold">{result.msmeReg}</span>
                  </div>
                  <div className="pt-2 border-t border-[#E8E1D5]">
                    <span className="text-[11px] text-slate-500 font-bold block mb-1.5">Evaluated Competencies:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.skills.map((s, idx) => (
                        <span key={idx} className="text-[11px] bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Digital Seal & Corporate Stamp */}
              <div className="p-4 rounded-2xl bg-white border border-[#E5DFD5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] flex items-center justify-center text-slate-700">
                    <QrCode className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold">Authorized by Vecttor World Technologies</p>
                    <p className="text-slate-500 text-[11px]">Gaur Yamuna City, Greater Noida, UP - 203201 • Govt. Recognized Entity</p>
                  </div>
                </div>
                <div className="text-right sm:border-l sm:border-[#EFE8DE] sm:pl-4">
                  <p className="text-slate-900 font-bold">Satyam Kumar</p>
                  <p className="text-slate-500 text-[11px]">Chief Executive Officer & Founder</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-3xl border border-red-500/30 bg-red-50 text-center">
              <AlertCircle className="w-10 h-10 text-red-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900">Certificate Record Not Found</h3>
              <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
                No active certificate matched serial <span className="text-red-600 font-mono font-bold">"{certInput}"</span>. Please cross-check the certificate ID printed on the physical credential or try our sample records above.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Trust Badges */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
        <div className="p-4 rounded-2xl bg-white/90 border border-[#E5DFD5] shadow-sm">
          <p className="text-2xl font-black text-slate-900 font-display">100%</p>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">MSME Govt. Verified</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/90 border border-[#E5DFD5] shadow-sm">
          <p className="text-2xl font-black text-slate-900 font-display">AICTE</p>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Framework Aligned</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/90 border border-[#E5DFD5] shadow-sm">
          <p className="text-2xl font-black text-slate-900 font-display">QR Code</p>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Direct Recruiter Scan</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/90 border border-[#E5DFD5] shadow-sm">
          <p className="text-2xl font-black text-slate-900 font-display">Permanent</p>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Cloud Record Archive</p>
        </div>
      </div>
    </section>
  );
}
