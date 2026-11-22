import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrackList from './components/TrackList';
import StudentWorkspace from './components/StudentWorkspace';
import CertificateVerifier from './components/CertificateVerifier';
import InstitutionalTPO from './components/InstitutionalTPO';
import Footer from './components/Footer';
import ApplicationModal from './components/ApplicationModal';
import { faqsData } from './data/tracksData';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('tracks');
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [selectedTrackForApply, setSelectedTrackForApply] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const handleOpenApply = (trackId = null) => {
    setSelectedTrackForApply(trackId);
    setIsApplyOpen(true);
  };

  const handleCloseApply = () => {
    setIsApplyOpen(false);
    setSelectedTrackForApply(null);
  };

  const handleSuccessfulApply = (newApplication) => {
    setIsApplyOpen(false);
    setActiveTab('workspace');
    const el = document.getElementById('workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    const targetMap = {
      tracks: 'tracks',
      workspace: 'workspace',
      verify: 'verify',
      institutional: 'colleges'
    };
    const el = document.getElementById(targetMap[tab]);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] bg-cream-canvas text-slate-900 selection:bg-red-600 selection:text-white relative">
      {/* Official Sticky Navbar */}
      <Navbar
        onOpenApply={() => handleOpenApply(null)}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
      />

      {/* Hero Section */}
      <Hero
        onOpenApply={() => handleOpenApply(null)}
        onExploreTracks={() => handleTabChange('tracks')}
      />

      {/* Main Track Offerings */}
      <TrackList onOpenApply={handleOpenApply} />

      {/* Student Candidate Portal / Workspace (Submission & Tracking) */}
      <div id="workspace">
        <StudentWorkspace onOpenApply={() => handleOpenApply(null)} />
      </div>

      {/* Real-Time Certificate Verification Engine */}
      <div id="verify">
        <CertificateVerifier />
      </div>

      {/* College Placement Cell / Institutional MoU Request */}
      <div id="colleges">
        <InstitutionalTPO />
      </div>

      {/* Frequently Asked Questions */}
      <section id="faqs" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-[#E8E2D9]">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-800/15 bg-amber-500/10 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-4">
            <HelpCircle className="w-4 h-4 text-red-600" /> Transparency & Guidelines
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Frequently Asked <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Everything you need to know about eligibility, college credit recognition, and technical evaluation.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqsData.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#E8E2D9] bg-white/90 backdrop-blur-md overflow-hidden transition-all shadow-sm hover:border-[#D5CABE]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF7F2] transition-colors"
                >
                  <span className="font-semibold text-slate-800 text-sm sm:text-base">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-red-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#F0EAE1] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Enterprise Footer */}
      <Footer />

      {/* 4-Step Application Modal */}
      {isApplyOpen && (
        <ApplicationModal
          initialTrackId={selectedTrackForApply}
          onClose={handleCloseApply}
          onSuccessApply={handleSuccessfulApply}
        />
      )}
    </div>
  );
}
