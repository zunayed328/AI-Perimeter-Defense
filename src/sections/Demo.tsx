import { useState, useEffect, useRef } from 'react';

interface Detection {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  confidence: number;
  threat: 'SAFE' | 'ATTENTION' | 'WARNING' | 'CRITICAL';
  trackPoints: { x: number; y: number }[];
}

const THREAT_COLORS = {
  SAFE: '#22c55e',
  ATTENTION: '#eab308',
  WARNING: '#f97316',
  CRITICAL: '#ef4444',
};

export default function Demo() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const [detections] = useState<Detection[]>([
    {
      id: 'T-001', x: 80, y: 60, vx: 2.5, vy: 1.2,
      label: 'Mach 8.2', confidence: 0.94, threat: 'WARNING',
      trackPoints: [{ x: 80, y: 60 }],
    },
    {
      id: 'T-002', x: 250, y: 90, vx: -1.8, vy: 0.5,
      label: 'Mach 12.1', confidence: 0.87, threat: 'ATTENTION',
      trackPoints: [{ x: 250, y: 90 }],
    },
    {
      id: 'T-003', x: 160, y: 140, vx: 0.3, vy: -2.1,
      label: 'Mach 4.5', confidence: 0.97, threat: 'CRITICAL',
      trackPoints: [{ x: 160, y: 140 }],
    },
    {
      id: 'T-004', x: 320, y: 50, vx: -0.5, vy: 1.0,
      label: 'Mach 6.8', confidence: 0.72, threat: 'SAFE',
      trackPoints: [{ x: 320, y: 50 }],
    },
  ]);

  const [liveDetections, setLiveDetections] = useState(detections);

  const tickRef = useRef(tick);
  tickRef.current = tick;

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 200);
    return () => clearInterval(interval);
  }, [paused]);

  useEffect(() => {
    setLiveDetections(prev => {
      return prev.map(d => {
        let nx = d.x + d.vx;
        let ny = d.y + d.vy;
        // Bounce off edges
        if (nx < 20 || nx > 360) { d = { ...d, vx: -d.vx }; nx = d.x + d.vx; }
        if (ny < 20 || ny > 190) { d = { ...d, vy: -d.vy }; ny = d.y + d.vy; }
        const newPoints = [...d.trackPoints, { x: nx, y: ny }].slice(-20);
        return { ...d, x: nx, y: ny, trackPoints: newPoints, confidence: Math.max(0.5, Math.min(1, d.confidence + (Math.random() - 0.5) * 0.03)) };
      });
    });
  }, [tick]);

  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('visible'); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const cycleLatency = (32 + Math.sin(tick * 0.3) * 5).toFixed(1);
  const frameCount = tick;

  return (
    <section id="demo" ref={ref} className="section-card bg-navy-900 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">Section 10</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">Live Demo</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6 rounded-full" />
          <p className="text-slate-400 max-w-2xl mx-auto">"What the system sees" — simulated real-time display with detections, tracks, threat levels, confidence scores, and latency.</p>
        </div>

        <div className="bg-slate-950 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-slate-400 font-mono">AI-DEFENSE :: OPERATOR DISPLAY v1.0</span>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <span>Frame: {frameCount}</span>
              <span>Latency: {cycleLatency} ms</span>
              <span className={paused ? 'text-red-400' : 'text-green-400'}>{paused ? 'PAUSED' : 'LIVE'}</span>
            </div>
          </div>

          {/* Main display */}
          <div ref={canvasRef} className="relative">
            <svg viewBox="0 0 400 210" className="w-full" style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0f2035 100%)' }}>
              {/* Grid */}
              {Array.from({ length: 20 }, (_, i) => (
                <line key={`gh${i}`} x1="0" y1={i * 10.5} x2="400" y2={i * 10.5} stroke="#1e3a5f" strokeWidth="0.3" />
              ))}
              {Array.from({ length: 40 }, (_, i) => (
                <line key={`gv${i}`} x1={i * 10} y1="0" x2={i * 10} y2="210" stroke="#1e3a5f" strokeWidth="0.3" />
              ))}

              {/* Range rings */}
              <circle cx="200" cy="105" r="80" fill="none" stroke="#1e3a5f" strokeWidth="0.5" />
              <circle cx="200" cy="105" r="40" fill="none" stroke="#1e3a5f" strokeWidth="0.5" />

              {/* Sensor FOV */}
              <text x="10" y="15" fill="#475569" fontSize="8">RADAR: X-BAND ACTIVE</text>
              <text x="10" y="25" fill="#475569" fontSize="8">IR/EO: MWIR + HD-EO</text>
              <text x="10" y="205" fill="#475569" fontSize="7">RANGE: 0–50 km | AZ: ±45°</text>

              {/* Tracks and detections */}
              {liveDetections.map(d => {
                const color = THREAT_COLORS[d.threat];
                return (
                  <g key={d.id}>
                    {/* Track history */}
                    {d.trackPoints.length > 1 && (
                      <polyline
                        points={d.trackPoints.map(p => `${p.x},${p.y}`).join(' ')}
                        fill="none" stroke={color} strokeWidth="1" opacity="0.4"
                        strokeDasharray="2,2"
                      />
                    )}
                    {/* Uncertainty ellipse */}
                    <ellipse cx={d.x} cy={d.y} rx="15" ry="10" fill={color} opacity="0.08" stroke={color} strokeWidth="0.5" strokeDasharray="3,2" />
                    {/* Detection marker */}
                    <circle cx={d.x} cy={d.y} r="4" fill={color} opacity="0.9">
                      <animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite" />
                    </circle>
                    {/* Label */}
                    <rect x={d.x - 30} y={d.y - 22} width="60" height="18" rx="3" fill={color} opacity="0.2" />
                    <text x={d.x} y={d.y - 14} fill={color} fontSize="7" textAnchor="middle" fontWeight="700">{d.id} | {d.label}</text>
                    <text x={d.x} y={d.y - 6} fill={color} fontSize="6" textAnchor="middle" opacity="0.8">{(d.confidence * 100).toFixed(0)}% | {d.threat}</text>
                  </g>
                );
              })}

              {/* Scan line effect */}
              <line x1="0" y1={(tick * 2) % 210} x2="400" y2={(tick * 2) % 210} stroke="#22c55e" strokeWidth="0.3" opacity="0.15" />
            </svg>
          </div>

          {/* Status bar */}
          <div className="grid grid-cols-4 gap-px bg-slate-800 border-t border-slate-700">
            {liveDetections.map(d => (
              <div key={d.id} className="p-2 text-center" style={{ backgroundColor: THREAT_COLORS[d.threat] + '15' }}>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: THREAT_COLORS[d.threat] }} />
                  <span className="text-xs font-mono font-bold" style={{ color: THREAT_COLORS[d.threat] }}>{d.id}</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{d.label}</div>
                <div className="text-xs text-slate-500">{(d.confidence * 100).toFixed(0)}% conf</div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-t border-slate-700">
            <div className="flex gap-2">
              <button
                onClick={() => setPaused(!paused)}
                className={`px-3 py-1 rounded text-xs font-semibold ${paused ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
              >
                {paused ? '▶ Resume' : '⏸ Pause'}
              </button>
              <button onClick={() => { setTick(0); }} className="px-3 py-1 rounded text-xs font-semibold bg-slate-600 text-white">
                ↺ Reset
              </button>
            </div>
            <div className="text-xs text-slate-500 font-mono">
              Cycle: {cycleLatency} ms | Objects: {liveDetections.length} | Fusion: Late | Model: MobileViT-INT8
            </div>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-slate-300 mb-2">Detection Overlay</h4>
            <p className="text-xs text-slate-500">Colored circles show detections with pulsing animation. Dashed ellipses show track uncertainty bounds.</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-slate-300 mb-2">Track History</h4>
            <p className="text-xs text-slate-500">Dashed lines show recent track positions. Color matches threat level: green → yellow → orange → red.</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-slate-300 mb-2">Threat Escalation</h4>
            <p className="text-xs text-slate-500">Each track shows object type, Mach number, and calibrated confidence. CRITICAL tracks require HITL acknowledgment.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
