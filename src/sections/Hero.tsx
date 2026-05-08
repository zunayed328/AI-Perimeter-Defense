import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="section-card relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700"
    >
      {/* Animated radar background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <svg viewBox="0 0 400 400" className="w-[600px] h-[600px]">
          <defs>
            <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="none" stroke="#22c55e" strokeWidth="0.5" opacity="0.4" />
          <circle cx="200" cy="200" r="140" fill="none" stroke="#22c55e" strokeWidth="0.5" opacity="0.3" />
          <circle cx="200" cy="200" r="100" fill="none" stroke="#22c55e" strokeWidth="0.5" opacity="0.3" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="#22c55e" strokeWidth="0.5" opacity="0.2" />
          <line x1="20" y1="200" x2="380" y2="200" stroke="#22c55e" strokeWidth="0.5" opacity="0.2" />
          <line x1="200" y1="20" x2="200" y2="380" stroke="#22c55e" strokeWidth="0.5" opacity="0.2" />
          <g className="animate-radar-sweep" style={{ transformOrigin: '200px 200px' }}>
            <path d="M200,200 L200,20 A180,180 0 0,0 72,110 Z" fill="url(#sweepGrad)" />
          </g>
          <circle cx="150" cy="120" r="4" fill="#fbbf24" opacity="0.8">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="260" cy="160" r="3" fill="#ef4444" opacity="0.9">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="180" cy="280" r="3" fill="#fbbf24" opacity="0.7">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Edge-AI Perimeter & Airspace Situational Awareness
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          AI Defense
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"> System</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Detect, track, and classify high-speed aerial objects with edge-deployed multi-sensor fusion — bounded latency, offline operation, small footprint.
        </p>

        {/* Key constraints */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { icon: '⚡', label: 'Bounded Latency', value: '< 50 ms', color: 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30' },
            { icon: '📡', label: 'Offline', value: 'No Cloud', color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30' },
            { icon: '💎', label: 'Small Footprint', value: '< 50 MB', color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30' },
            { icon: '🔒', label: 'Fail-Safe', value: 'HITL', color: 'from-green-500/20 to-emerald-500/20 border-green-500/30' },
          ].map((c) => (
            <div key={c.label} className={`flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r ${c.color} border backdrop-blur-sm`}>
              <span className="text-2xl">{c.icon}</span>
              <div className="text-left">
                <div className="text-xs text-slate-400 uppercase tracking-wider">{c.label}</div>
                <div className="text-white font-semibold">{c.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollTo('problem')}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
          >
            Overview
          </button>
          <button
            onClick={() => scrollTo('demo')}
            className="px-8 py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-purple-600/25 hover:shadow-purple-500/40 hover:-translate-y-0.5"
          >
            Live Demo
          </button>
          <button
            onClick={() => scrollTo('supervisor')}
            className="px-8 py-3.5 border-2 border-slate-500 hover:border-white text-slate-300 hover:text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5"
          >
            Supervisor Deck
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center text-slate-500">
          <span className="text-xs uppercase tracking-widest mb-2">Scroll to explore</span>
          <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
