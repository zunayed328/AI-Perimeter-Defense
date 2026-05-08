import { useState, useEffect, useCallback } from 'react';
import Hero from './sections/Hero';
import ProblemScope from './sections/ProblemScope';
import SystemArchitecture from './sections/SystemArchitecture';
import DataSimulation from './sections/DataSimulation';
import ModelsMethods from './sections/ModelsMethods';
import EdgeDeployment from './sections/EdgeDeployment';
import RealTimePipeline from './sections/RealTimePipeline';
import Evaluation from './sections/Evaluation';
import Explainability from './sections/Explainability';
import Demo from './sections/Demo';
import SupervisorDeck from './sections/SupervisorDeck';
import References from './sections/References';

const navItems = [
  { id: 'hero', label: 'Home', short: '🏠' },
  { id: 'problem', label: 'Problem', short: '🎯' },
  { id: 'architecture', label: 'Architecture', short: '🏗️' },
  { id: 'data', label: 'Data', short: '📊' },
  { id: 'models', label: 'Models', short: '🧠' },
  { id: 'edge', label: 'Edge', short: '🔌' },
  { id: 'pipeline', label: 'Pipeline', short: '⏱️' },
  { id: 'evaluation', label: 'Evaluation', short: '📈' },
  { id: 'explainability', label: 'Safety', short: '🔒' },
  { id: 'demo', label: 'Demo', short: '🎮' },
  { id: 'supervisor', label: 'Deck', short: '📋' },
  { id: 'references', label: 'Refs', short: '📚' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: '-80px 0px 0px 0px' }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy-900/95 backdrop-blur-md shadow-lg shadow-black/10' : 'bg-navy-900/80 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 flex-shrink-0">
              <svg viewBox="0 0 32 32" className="w-8 h-8">
                <circle cx="16" cy="16" r="14" fill="none" stroke="#22c55e" strokeWidth="1.5" opacity="0.5" />
                <circle cx="16" cy="16" r="8" fill="none" stroke="#22c55e" strokeWidth="1" opacity="0.3" />
                <circle cx="16" cy="16" r="3" fill="#22c55e" opacity="0.8" />
                <line x1="16" y1="2" x2="16" y2="30" stroke="#22c55e" strokeWidth="0.5" opacity="0.3" />
                <line x1="2" y1="16" x2="30" y2="16" stroke="#22c55e" strokeWidth="0.5" opacity="0.3" />
              </svg>
              <span className="text-white font-bold text-sm hidden sm:block">AI Defense</span>
            </button>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-blue-600/20 text-blue-300'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Print button & mobile menu toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-medium transition-all"
                title="Print Supervisor Deck"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Deck
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-all"
              >
                {mobileMenuOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-slate-700 py-3 space-y-1 animate-fade-in-up">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-blue-600/20 text-blue-300'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.short} {item.label}
                </button>
              ))}
              <button
                onClick={() => { window.print(); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5"
              >
                🖨️ Print Supervisor Deck
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Section progress indicator */}
      <div className="no-print fixed top-16 left-0 right-0 z-40 h-0.5 bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 transition-all duration-300"
          style={{
            width: `${((navItems.findIndex(n => n.id === activeSection) + 1) / navItems.length) * 100}%`
          }}
        />
      </div>

      {/* Main content */}
      <main>
        <Hero />
        <ProblemScope />
        <SystemArchitecture />
        <DataSimulation />
        <ModelsMethods />
        <EdgeDeployment />
        <RealTimePipeline />
        <Evaluation />
        <Explainability />
        <Demo />
        <SupervisorDeck />
        <References />
      </main>

      {/* Back to top */}
      <button
        onClick={() => scrollTo('hero')}
        className={`no-print fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/25 flex items-center justify-center hover:bg-blue-500 transition-all hover:-translate-y-0.5 ${scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}
