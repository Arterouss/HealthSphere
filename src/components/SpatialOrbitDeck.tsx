'use client';

import { Moon, Droplets, Apple, Dumbbell, Heart } from 'lucide-react';

type Pillar = 'all' | 'sleep' | 'hydration' | 'nutrition' | 'activity' | 'mood';

interface Props {
  score: number;
  status: string;
  activePillar: Pillar;
  onPillarChange: (p: Pillar) => void;
}

const pillars: { id: Pillar; icon: typeof Moon; label: string; cls: string }[] = [
  { id: 'sleep', icon: Moon, label: 'Sleep', cls: 'satellite-sleep' },
  { id: 'hydration', icon: Droplets, label: 'Hydration', cls: 'satellite-hydration' },
  { id: 'nutrition', icon: Apple, label: 'Nutrition', cls: 'satellite-nutrition' },
  { id: 'activity', icon: Dumbbell, label: 'Activity', cls: 'satellite-activity' },
  { id: 'mood', icon: Heart, label: 'Mood', cls: 'satellite-mood' },
];

const pillarColors: Record<string, string> = {
  sleep: 'var(--deep-lavender)',
  hydration: 'var(--cyber-cyan)',
  nutrition: 'var(--solar-amber)',
  activity: 'var(--bio-lime)',
  mood: 'var(--pulse-rose)',
};

export default function SpatialOrbitDeck({ score, status, activePillar, onPillarChange }: Props) {
  const scoreColor = score >= 80 ? 'var(--bio-lime)' : score >= 60 ? 'var(--solar-amber)' : 'var(--pulse-rose)';

  return (
    <section className="orbit-section">
      <p className="orbit-section-label">Vital Sphere Dashboard</p>

      <div className="orbit-container">
        {/* Orbit ring */}
        <div className="orbit-ring" />

        {/* Central Vital Sphere */}
        <div className="vital-sphere">
          <div className="vital-sphere-ring-glow" />
          <div className="vital-sphere-ring" />
          <div className="vital-sphere-ring-inner" />
          <div style={{ textAlign: 'center', zIndex: 1, position: 'relative' }}>
            <div style={{ fontSize: 52, fontWeight: 800, color: scoreColor, lineHeight: 1, letterSpacing: -2 }}>
              {score}
            </div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>/ 100</div>
            <div style={{
              fontSize: 11,
              fontWeight: 700,
              color: scoreColor,
              marginTop: 8,
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}>
              {status}
            </div>
          </div>
        </div>

        {/* Planetary Satellites */}
        {pillars.map((p) => {
          const Icon = p.icon;
          const isActive = activePillar === p.id;
          return (
            <button
              key={p.id}
              className={`satellite ${p.cls} ${isActive ? 'active' : ''}`}
              onClick={() => onPillarChange(isActive ? 'all' : p.id)}
              title={p.label}
              style={isActive ? { borderColor: pillarColors[p.id] } : {}}
            >
              <Icon size={20} color={isActive ? pillarColors[p.id] : 'rgba(255,255,255,0.5)'} />
            </button>
          );
        })}
      </div>

      {/* Pillar labels */}
      <div style={{
        display: 'flex',
        gap: 16,
        marginTop: 16,
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        {pillars.map((p) => (
          <button
            key={p.id}
            onClick={() => onPillarChange(activePillar === p.id ? 'all' : p.id)}
            style={{
              background: activePillar === p.id ? `${pillarColors[p.id]}15` : 'transparent',
              border: `1px solid ${activePillar === p.id ? `${pillarColors[p.id]}40` : 'rgba(255,255,255,0.06)'}`,
              borderRadius: 'var(--radius-full)',
              padding: '6px 16px',
              fontSize: 12,
              color: activePillar === p.id ? pillarColors[p.id] : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              fontWeight: activePillar === p.id ? 600 : 400,
              fontFamily: 'var(--font-sans)',
              transition: 'all 0.3s ease',
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
    </section>
  );
}
