import React, { useState } from 'react';
import { tracksData } from '../data/tracksData';
import { X, CheckCircle2, ArrowRight, ArrowLeft, Building2, Globe2, Sparkles, FileText, Send, Copy, Check } from 'lucide-react';

export default function ApplicationModal({ initialTrackId, onClose, onSuccessApply }) {
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [submittedApp, setSubmittedApp] = useState(null);

  const [formData, setFormData] = useState({
    trackId: initialTrackId || tracksData[0].id,
    mode: 'Online (Remote)',
    duration: '6 Weeks',
    fullName: '',
    email: '',
    whatsapp: '',
    collegeName: '',
    degree: 'B.Tech / B.E.',
    branch: 'Computer Science & Engineering (CSE)',
    passingYear: '2026',
    cgpa: '',
    githubUrl: '',
    linkedinUrl: '',
    resumeLink: '',
    motivation: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep(prev => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Generate unique ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const appId = `VW-2026-INT-${randomNum}`;
    
    const newRecord = {
      ...formData,
      appId,
      submittedAt: new Date().toISOString(),
      status: 'Submitted - Under Human Review',
      taskStatus: 'Pending Shortlisting',
    };

    // Save to localStorage for demo persistence
    try {
      const existing = JSON.parse(localStorage.getItem('vecttor_intern_apps') || '[]');
      existing.unshift(newRecord);
      localStorage.setItem('vecttor_intern_apps', JSON.stringify(existing));
      localStorage.setItem('vecttor_active_candidate', JSON.stringify(newRecord));
    } catch (err) {
      console.error(err);
    }

    setSubmittedApp(newRecord);
    setStep(4);
    if (onSuccessApply) {
      onSuccessApply(newRecord);
    }
  };

  const copyAppId = () => {
    if (submittedApp) {
      navigator.clipboard.writeText(submittedApp.appId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-[#E2D8CC] rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#F4EFE6] hover:bg-[#EAE2D4] text-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
              {step <= 3 ? `Step ${step} of 3` : 'Submission Complete'}
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-xs text-slate-500 font-medium">Vecttor World Technologies</span>
          </div>
          <h3 className="text-2xl font-display font-extrabold text-slate-900">
            {step === 1 && 'Select Track & Immersion Mode'}
            {step === 2 && 'Personal & Academic Credentials'}
            {step === 3 && 'Technical Links & Resume'}
            {step === 4 && 'Application Successfully Logged!'}
          </h3>
        </div>

        {/* STEP 1: Track & Mode Selection */}
        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Specialization Track *
              </label>
              <select
                name="trackId"
                value={formData.trackId}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] focus:border-red-600 focus:bg-white text-slate-900 text-sm outline-none transition-colors"
              >
                {tracksData.map(t => (
                  <option key={t.id} value={t.id}>{t.title} ({t.duration})</option>
                ))}
              </select>
            </div>

            {/* Mode selection radio cards */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Internship Mode *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    formData.mode === 'Online (Remote)'
                      ? 'bg-red-50/80 border-red-500 text-slate-900 shadow-sm'
                      : 'bg-[#FAF7F2] border-[#E5DFD5] text-slate-600 hover:border-slate-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="mode"
                    value="Online (Remote)"
                    checked={formData.mode === 'Online (Remote)'}
                    onChange={handleChange}
                    className="mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900">
                      <Globe2 className="w-4 h-4 text-blue-600" /> Online (Remote)
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Work from home with weekly sprint demos & code reviews.</p>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    formData.mode === 'Offline (Greater Noida HQ)'
                      ? 'bg-red-50/80 border-red-500 text-slate-900 shadow-sm'
                      : 'bg-[#FAF7F2] border-[#E5DFD5] text-slate-600 hover:border-slate-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="mode"
                    value="Offline (Greater Noida HQ)"
                    checked={formData.mode === 'Offline (Greater Noida HQ)'}
                    onChange={handleChange}
                    className="mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900">
                      <Building2 className="w-4 h-4 text-red-600" /> Offline (In-Person)
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Gaur Yamuna City, Greater Noida HQ (Mon–Fri 9 AM – 7 PM).</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Preferred Duration *
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['4 Weeks', '6 Weeks', '8 Weeks'].map(dur => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, duration: dur }))}
                    className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      formData.duration === dur
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-[#FAF7F2] text-slate-700 border-[#E5DFD5] hover:border-slate-400'
                    }`}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-500/25"
            >
              <span>Continue to Academic Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: Personal & Academic Credentials */}
        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="e.g. Satyam Sharma"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] focus:border-red-600 focus:bg-white text-slate-900 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@college.edu / gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] focus:border-red-600 focus:bg-white text-slate-900 text-sm outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">WhatsApp / Mobile Number *</label>
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] focus:border-red-600 focus:bg-white text-slate-900 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">College / University Name *</label>
                <input
                  type="text"
                  name="collegeName"
                  required
                  placeholder="e.g. Galgotias / AKTU / Delhi Univ"
                  value={formData.collegeName}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] focus:border-red-600 focus:bg-white text-slate-900 text-sm outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Degree *</label>
                <input
                  type="text"
                  name="degree"
                  placeholder="B.Tech, BCA, MCA, B.Sc"
                  value={formData.degree}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-sm outline-none focus:border-red-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Passing Year *</label>
                <select
                  name="passingYear"
                  value={formData.passingYear}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-sm outline-none focus:border-red-600"
                >
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">CGPA / %</label>
                <input
                  type="text"
                  name="cgpa"
                  placeholder="e.g. 8.4 or 82%"
                  value={formData.cgpa}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-sm outline-none focus:border-red-600"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 rounded-xl bg-[#F4EFE6] hover:bg-[#EAE2D4] text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="submit"
                className="w-2/3 py-3 rounded-xl bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-500/25"
              >
                <span>Continue to Technical Links</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Technical Links & Resume */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Resume Link (Google Drive / Dropbox / PDF) *
              </label>
              <input
                type="url"
                name="resumeLink"
                required
                placeholder="https://drive.google.com/file/d/..."
                value={formData.resumeLink}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] focus:border-red-600 focus:bg-white text-slate-900 text-sm outline-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">Please ensure 'Anyone with link can view' is enabled.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">GitHub Profile Link</label>
                <input
                  type="url"
                  name="githubUrl"
                  placeholder="https://github.com/username"
                  value={formData.githubUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-sm outline-none focus:border-red-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">LinkedIn Profile Link</label>
                <input
                  type="url"
                  name="linkedinUrl"
                  placeholder="https://linkedin.com/in/username"
                  value={formData.linkedinUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-sm outline-none focus:border-red-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Why do you want to intern at Vecttor.world? (Brief)
              </label>
              <textarea
                name="motivation"
                rows="3"
                placeholder="Share your technical interests, projects you've built, and what you aim to achieve..."
                value={formData.motivation}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-sm outline-none focus:border-red-600"
              />
            </div>

            {/* Compliance Guarantee */}
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] flex items-center gap-2.5 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Zero-fee guarantee under AICTE & MSME corporate guidelines.</span>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 py-3 rounded-xl bg-[#F4EFE6] hover:bg-[#EAE2D4] text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="submit"
                className="w-2/3 py-3.5 rounded-xl bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xl shadow-red-500/25"
              >
                <Send className="w-4 h-4" />
                <span>Submit Official Application</span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: Success & Registration Card */}
        {step === 4 && submittedApp && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-600/10 border border-emerald-600/30 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h4 className="text-xl font-display font-extrabold text-slate-900 mb-2">
              Application Successfully Registered!
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
              Your profile has been placed in our engineering review queue. A copy has been saved to your browser session.
            </p>

            {/* Application Registration Card */}
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E5DFD5] text-left max-w-md mx-auto mb-6 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5DFD5] mb-3">
                <span className="text-xs text-slate-500 font-bold uppercase">Application ID:</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-extrabold text-red-600">{submittedApp.appId}</span>
                  <button onClick={copyAppId} className="text-slate-500 hover:text-slate-900">
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-700">
                <p><span className="text-slate-500">Candidate:</span> <strong className="text-slate-900">{submittedApp.fullName}</strong></p>
                <p><span className="text-slate-500">Track:</span> {tracksData.find(t => t.id === submittedApp.trackId)?.title}</p>
                <p><span className="text-slate-500">Mode:</span> {submittedApp.mode}</p>
                <p><span className="text-slate-500">Duration:</span> {submittedApp.duration}</p>
                <p><span className="text-slate-500">Status:</span> <span className="text-amber-800 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-600/20">Under Review by Tech Mentors</span></p>
              </div>
            </div>

            {/* Next Steps List */}
            <div className="text-left text-xs text-slate-600 space-y-2 max-w-md mx-auto mb-8 bg-white p-4 rounded-xl border border-[#E5DFD5] shadow-sm">
              <h5 className="font-bold text-slate-900 mb-1">What Happens Next?</h5>
              <p>1. <strong>Human Review:</strong> Our Technical Leads review your resume & projects within 48 hours.</p>
              <p>2. <strong>Interview Invite:</strong> Shortlisted candidates receive Google Meet / Office invite on registered email.</p>
              <p>3. <strong>Offer Letter:</strong> Selected candidates receive formal Offer Letter with unique candidate ID.</p>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-colors"
            >
              Done & Return to Portal
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
