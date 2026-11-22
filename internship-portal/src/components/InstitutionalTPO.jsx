import React, { useState } from 'react';
import { Building2, GraduationCap, Users, Award, CheckCircle2, Send, Mail, Phone, FileCheck, Sparkles } from 'lucide-react';

export default function InstitutionalTPO() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    collegeName: '',
    repName: '',
    designation: 'Training & Placement Officer (TPO)',
    email: '',
    phone: '',
    batchSize: '50 - 150 Students',
    trackOfInterest: 'AI Voice & Autonomous LLM Systems',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem('vw_college_inquiries') || '[]');
    existing.push({ ...formData, timestamp: new Date().toISOString() });
    localStorage.setItem('vw_college_inquiries', JSON.stringify(existing));
    setFormSubmitted(true);
  };

  return (
    <section id="colleges" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E8E2D9]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Enterprise Proposition */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-800/15 bg-amber-500/10 text-amber-900 text-xs font-bold tracking-wider uppercase shadow-sm">
            <GraduationCap className="w-4 h-4 text-red-600" /> Academic & Corporate Alliance
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight font-display">
            Institutional MoU & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              Campus Hiring Partnerships
            </span>
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            Vecttor World Technologies collaborates directly with Engineering Colleges, Autonomous Universities, and Technical Institutions across India to provide AICTE-compliant semester internships, industrial capstone projects, and direct PPO pipelines.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 shrink-0 mt-0.5">
                <FileCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Full AICTE & UGC Compliance</h4>
                <p className="text-xs text-slate-500 mt-0.5">Mandatory summer/winter internship credits with verifiable logbooks, mentor reviews, and viva documentation.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 shrink-0 mt-0.5">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Greater Noida HQ Industrial Visits</h4>
                <p className="text-xs text-slate-500 mt-0.5">Hands-on offline cohorts at our Gaur Yamuna City facility for real-world software product engineering experience.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 shrink-0 mt-0.5">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Institutional TPO Analytics Portal</h4>
                <p className="text-xs text-slate-500 mt-0.5">HODs and Placement Cells get live batch performance tracking, attendance verification, and milestone updates.</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E5DFD5] shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-600/25 flex items-center justify-center text-emerald-600">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Official MSME Government Registered Partner</p>
              <p className="text-xs font-mono font-bold text-slate-800 mt-0.5">Reg: UDYAM-UP-28-0251434 • Tech Division</p>
            </div>
          </div>
        </div>

        {/* Right Column: TPO Partnership Inquiry Form */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#E5DFD5] bg-white/95 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-amber-900/5 relative">
            <div className="flex items-center justify-between pb-5 border-b border-[#EFE8DE] mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Request Institutional MoU</h3>
                <p className="text-xs text-slate-500 mt-0.5">For TPOs, Deans, Department Heads & Placement Cells</p>
              </div>
              <Sparkles className="w-5 h-5 text-red-600" />
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600/10 border border-emerald-600/30 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">MoU Partnership Request Initiated!</h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-bold text-slate-900">{formData.repName}</span>. Our Corporate Relations and Academic Liaison team will contact you within 24 business hours at <span className="text-red-600 font-bold">{formData.email}</span>.
                </p>
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-xs text-slate-600 max-w-sm mx-auto">
                  Direct Line for TPOs: <span className="text-slate-900 font-mono font-bold">+91 99737 98413</span>
                  <br />Email: <span className="text-slate-900 font-mono font-bold">contact@vecttor.world</span>
                </div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs text-red-600 hover:text-red-700 underline font-bold"
                >
                  Submit another institution inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">College / University Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.collegeName}
                    onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                    placeholder="e.g. Bennett University / AKTU Affiliated Institute"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Official Representative Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.repName}
                      onChange={(e) => setFormData({ ...formData, repName: e.target.value })}
                      placeholder="e.g. Dr. A. K. Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Designation *</label>
                    <select
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                    >
                      <option>Training & Placement Officer (TPO)</option>
                      <option>Dean - Academics / Placements</option>
                      <option>Head of Department (CSE / IT / AI)</option>
                      <option>Faculty Coordinator</option>
                      <option>Registrar / Vice Chancellor Office</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Institutional Email ID *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="tpo@college.edu.in"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Official Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Expected Student Batch</label>
                    <select
                      value={formData.batchSize}
                      onChange={(e) => setFormData({ ...formData, batchSize: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                    >
                      <option>20 - 50 Students</option>
                      <option>50 - 150 Students</option>
                      <option>150 - 300 Students</option>
                      <option>Entire Branch (300+ Students)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Primary Focus Area</label>
                    <select
                      value={formData.trackOfInterest}
                      onChange={(e) => setFormData({ ...formData, trackOfInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                    >
                      <option>AI Voice & Autonomous LLM Systems</option>
                      <option>Full-Stack SaaS Architecture</option>
                      <option>Python Automation & ML Engineering</option>
                      <option>All Tracks (Multi-disciplinary)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Additional Requirements or Custom Curriculum</label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Mention semester break dates, evaluation guidelines, or offline visit requirements..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-red-600 focus:bg-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-red-500/25 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Submit Institutional Partnership Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
