'use client';

import { useState, useCallback } from 'react';
import { Droplets, GlassWater, Plus } from 'lucide-react';

const DAILY_GOAL = 3000; // ml

function getInitialIntake(): number {
  if (typeof window === 'undefined') return 0;
  const saved = localStorage.getItem('hs-water');
  const savedDate = localStorage.getItem('hs-water-date');
  const today = new Date().toDateString();
  if (saved && savedDate === today) {
    return parseInt(saved);
  }
  localStorage.setItem('hs-water-date', today);
  localStorage.setItem('hs-water', '0');
  return 0;
}

export default function WaterCard() {
  const [intake, setIntake] = useState(getInitialIntake);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const addWater = useCallback((amount: number) => {
    setIntake((prev) => {
      const next = Math.min(prev + amount, DAILY_GOAL);
      localStorage.setItem('hs-water', String(next));
      return next;
    });

    // Trigger ripple
    const id = Date.now();
    const x = Math.random() * 80 + 10;
    const y = Math.random() * 40 + 30;
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1000);
  }, []);

  const pct = Math.round((intake / DAILY_GOAL) * 100);
  const fillHeight = `${(intake / DAILY_GOAL) * 100}%`;

  return (
    <div className="spatial-glass glow-cyan card-content">
      <div className="card-header">
        <div className="card-title">
          <Droplets size={18} color="var(--cyber-cyan)" />
          <span>Hydration Tracker</span>
        </div>
        <div className="card-badge" style={{ color: 'var(--cyber-cyan)', borderColor: 'rgba(0,242,254,0.2)' }}>
          {pct}%
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <div className="stat-value text-cyan">
            {(intake / 1000).toFixed(1)}
            <span className="stat-unit">L</span>
          </div>
          <div className="stat-label">of {DAILY_GOAL / 1000}L daily goal</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--cyber-cyan)' }}>
            {Math.max(0, Math.ceil((DAILY_GOAL - intake) / 250))}
          </div>
          <div className="stat-label">glasses left</div>
        </div>
      </div>

      {/* Water Fill Visual */}
      <div className="water-container" style={{ marginBottom: 16 }}>
        <div className="water-fill" style={{ height: fillHeight }} />
        {ripples.map((r) => (
          <div
            key={r.id}
            className="water-ripple"
            style={{ left: `${r.x}%`, top: `${r.y}%` }}
          />
        ))}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          fontWeight: 800,
          color: 'var(--cyber-cyan)',
          textShadow: '0 2px 10px rgba(0,242,254,0.3)',
          zIndex: 1,
        }}>
          {intake} ml
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'flex', gap: 10 }}>
        <button className="action-btn action-btn-cyan" onClick={() => addWater(250)} style={{ flex: 1 }}>
          <GlassWater size={14} />
          + 250ml Glass
        </button>
        <button className="action-btn action-btn-cyan" onClick={() => addWater(500)} style={{ flex: 1 }}>
          <Plus size={14} />
          + 500ml Bottle
        </button>
      </div>
    </div>
  );
}
