import React, { useState } from 'react';
import { tracksData } from '../data/tracksData';
import { ArrowRight, CheckCircle2, Clock, Globe2, Building2, Sparkles, ChevronDown, ChevronUp, Layers, Terminal, X } from 'lucide-react';

export default function TrackList({ onOpenApply }) {
  const [selectedTrackDetail, setSelectedTrackDetail] = useState(null);

  return (
    <section id="tracks" className="py-20 md:py-28 bg-transparent relative border-t border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-800/15 text-xs font-bold text-amber-900 mb-4 shadow-sm">
            <Layers className="w-3.5 h-3.5 text-red-600" />
            <span>Specialization Curricula</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight mb-4">
            Engineering Tracks for <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">2026 Cohort</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Each track is designed with real-world production code requirements. You will work under sprint deadlines, receive weekly mentor code reviews, and ship live software.
          </p>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {tracksData.map((track) => (
            <div
              key={track.id}
              className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white/95 border border-[#E5DFD5] hover:border-[#FF1F1F]/60 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/10 hover:-translate-y-1 backdrop-blur-sm"
            >
              <div>
                {/* Header Tag & Category */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full border shadow-sm ${track.badgeColor}`}>
                    {track.tag}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">{track.duration}</span>
                </div>

                {/* Track Title */}
                <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-red-600 transition-colors mb-3 leading-snug">
                  {track.title}
                </h3>

                {/* Overview */}
                <p className="text-xs text-slate-600 leading-relaxed mb-5 line-clamp-3">
                  {track.overview}
                </p>

                {/* Modes Supported */}
                <div className="flex items-center gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#FAF7F2] text-slate-700 border border-[#E8E1D5]">
                    <Globe2 className="w-3 h-3 text-blue-600" /> Online Remote
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#FAF7F2] text-slate-700 border border-[#E8E1D5]">
                    <Building2 className="w-3 h-3 text-red-600" /> Offline (Noida HQ)
                  </span>
                </div>

                {/* Core Tech Stack */}
                <div className="mb-6">
                  <h5 className="text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-2">Core Tech Stack:</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {track.skills.map((skill, i) => (
                      <span key={i} className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-[#F4EFE6] text-slate-700 border border-[#E5DFD5]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-[#EFE8DE] flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedTrackDetail(track)}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 transition-colors"
                >
                  <span>View Syllabus</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenApply(track.id)}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] hover:from-[#E11D48] hover:to-[#be123c] text-white text-xs font-bold transition-all shadow-md shadow-red-500/20 flex items-center gap-1.5"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Track Syllabus Detail Modal */}
      {selectedTrackDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-white border border-[#E2D8CC] rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border mb-2 inline-block ${selectedTrackDetail.badgeColor}`}>
                  {selectedTrackDetail.category} · {selectedTrackDetail.duration}
                </span>
                <h3 className="text-2xl font-display font-extrabold text-slate-900">
                  {selectedTrackDetail.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedTrackDetail(null)}
                className="p-2 rounded-full bg-[#F4EFE6] hover:bg-[#EBE4D8] text-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {selectedTrackDetail.overview}
            </p>

            {/* Deliverables by Week */}
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-red-600" />
              <span>Sprint Deliverables & Milestones:</span>
            </h4>

            <div className="space-y-3 mb-8">
              {selectedTrackDetail.deliverables.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DFD5]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-red-600">{item.week}</span>
                    <span className="text-xs text-slate-400">|</span>
                    <h5 className="text-sm font-bold text-slate-900">{item.title}</h5>
                  </div>
                  <p className="text-xs text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#EFE8DE]">
              <div className="text-xs text-slate-600">
                Prerequisites: <span className="text-slate-900 font-bold">{selectedTrackDetail.prerequisites}</span>
              </div>
              <button
                onClick={() => {
                  const tid = selectedTrackDetail.id;
                  setSelectedTrackDetail(null);
                  onOpenApply(tid);
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF1F1F] to-[#E11D48] text-white text-xs font-bold shadow-lg shadow-red-500/25"
              >
                Apply for this Track →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
