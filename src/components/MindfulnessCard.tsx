'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Wind, Play, Square, Timer } from 'lucide-react';

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale';

const PHASE_DURATION = 4000;

export default function MindfulnessCard() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalCycles, setTotalCycles] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const cleanup = useCallback(() => {
    timerRefs.current.forEach(clearTimeout);
    timerRefs.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const startBreathing = useCallback(() => {
    cleanup();
    const cycles = 5;
    setTotalCycles(cycles);
    setCycleCount(0);
    setPhase('idle');

    let completedCycles = 0;

    const schedulePhase = (p: Phase, delay: number) => {
      const t = setTimeout(() => setPhase(p), delay);
      timerRefs.current.push(t);
    };

    const scheduleCountdown = (delay: number) => {
      const t = setTimeout(() => {
        setSecondsLeft(4);
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
          setSecondsLeft((prev) => Math.max(0, prev - 1));
        }, 1000);
      }, delay);
      timerRefs.current.push(t);
    };

    const scheduleCycleComplete = (delay: number) => {
      const t = setTimeout(() => {
        completedCycles++;
        setCycleCount(completedCycles);
      }, delay);
      timerRefs.current.push(t);
    };

    const scheduleEnd = (delay: number) => {
      const t = setTimeout(() => {
        setPhase('idle');
        setSecondsLeft(0);
        cleanup();
      }, delay);
      timerRefs.current.push(t);
    };

    for (let c = 0; c < cycles; c++) {
      const base = c * PHASE_DURATION * 3;

      // Inhale
      schedulePhase('inhale', base);
      scheduleCountdown(base);

      // Hold
      schedulePhase('hold', base + PHASE_DURATION);
      scheduleCountdown(base + PHASE_DURATION);

      // Exhale
      schedulePhase('exhale', base + PHASE_DURATION * 2);
      scheduleCountdown(base + PHASE_DURATION * 2);

      // Cycle complete
      scheduleCycleComplete(base + PHASE_DURATION * 3);
    }

    // End
    scheduleEnd(cycles * PHASE_DURATION * 3);

    // Kick off first phase immediately
    setPhase('inhale');
    setSecondsLeft(4);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
  }, [cleanup]);

  const stopBreathing = useCallback(() => {
    setPhase('idle');
    setSecondsLeft(0);
    setCycleCount(0);
    cleanup();
  }, [cleanup]);

  const phaseLabel: Record<Phase, string> = {
    idle: 'Ready',
    inhale: 'Inhale...',
    hold: 'Hold...',
    exhale: 'Exhale...',
  };

  const phaseColor: Record<Phase, string> = {
    idle: 'rgba(255,255,255,0.4)',
    inhale: 'var(--cyber-cyan)',
    hold: 'var(--bio-lime)',
    exhale: 'var(--deep-lavender)',
  };

  const isActive = phase !== 'idle';

  return (
    <div className="spatial-glass glow-lavender card-content">
      <div className="card-header">
        <div className="card-title">
          <Wind size={18} color="var(--deep-lavender)" />
          <span>Mindfulness</span>
        </div>
        <div className="card-badge" style={{ color: 'var(--deep-lavender)' }}>
          <Timer size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
          Focus Breathe
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <div className={`breathing-circle ${phase !== 'idle' ? phase : ''}`}>
          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: phaseColor[phase] }}>
              {isActive ? secondsLeft : '🧘'}
            </div>
            <div style={{ fontSize: 13, color: phaseColor[phase], fontWeight: 600, marginTop: 4 }}>
              {phaseLabel[phase]}
            </div>
          </div>
        </div>

        {isActive && (
          <div style={{ display: 'flex', gap: 6 }}>
            {Array.from({ length: totalCycles }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: i < cycleCount ? 'var(--bio-lime)' : 'rgba(255,255,255,0.15)',
                  transition: 'background 0.3s ease',
                }}
              />
            ))}
          </div>
        )}

        {!isActive ? (
          <button className="action-btn action-btn-lavender" onClick={startBreathing}>
            <Play size={14} />
            Start 1-Min Focus Breathe
          </button>
        ) : (
          <button className="action-btn action-btn-rose" onClick={stopBreathing}>
            <Square size={14} />
            Stop
          </button>
        )}

        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.5 }}>
          {isActive
            ? `Cycle ${Math.min(cycleCount + 1, totalCycles)} of ${totalCycles} • 4s Inhale → 4s Hold → 4s Exhale`
            : '5 cycles of deep breathing • Reduces cortisol & stress'}
        </div>
      </div>
    </div>
  );
}
