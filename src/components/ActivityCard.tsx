'use client';

import { useState } from 'react';
import { Dumbbell, Check, Trophy, Flame } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  caloriesPer: number;
  icon: string;
  done: boolean;
}

const defaultExercises: Exercise[] = [
  { id: 'walk', name: 'Morning Walk (30 min)', caloriesPer: 150, icon: '🚶', done: false },
  { id: 'run', name: 'Running (20 min)', caloriesPer: 280, icon: '🏃', done: false },
  { id: 'gym', name: 'Gym Session (45 min)', caloriesPer: 350, icon: '🏋️', done: false },
  { id: 'yoga', name: 'Yoga Flow (30 min)', caloriesPer: 120, icon: '🧘', done: false },
  { id: 'cycle', name: 'Cycling (25 min)', caloriesPer: 220, icon: '🚴', done: false },
];

function getExercisesFromStorage(): Exercise[] {
  if (typeof window === 'undefined') return defaultExercises;
  const saved = localStorage.getItem('hs-exercises');
  const savedDate = localStorage.getItem('hs-exercises-date');
  const today = new Date().toDateString();
  if (saved && savedDate === today) {
    return JSON.parse(saved);
  }
  localStorage.setItem('hs-exercises-date', today);
  localStorage.setItem('hs-exercises', JSON.stringify(defaultExercises));
  return defaultExercises;
}

export default function ActivityCard() {
  const [exercises, setExercises] = useState<Exercise[]>(getExercisesFromStorage);

  const toggle = (id: string) => {
    const updated = exercises.map((e) => (e.id === id ? { ...e, done: !e.done } : e));
    setExercises(updated);
    localStorage.setItem('hs-exercises', JSON.stringify(updated));
  };

  const completedCount = exercises.filter((e) => e.done).length;
  const totalBurned = exercises.filter((e) => e.done).reduce((a, b) => a + b.caloriesPer, 0);
  const streakDays = 7;

  return (
    <div className="spatial-glass glow-lime card-content">
      <div className="card-header">
        <div className="card-title">
          <Dumbbell size={18} color="var(--bio-lime)" />
          <span>Activity &amp; Workout</span>
        </div>
        <div className="streak-badge">
          <Trophy size={12} />
          {streakDays}-day streak
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 20 }}>
        <div>
          <div className="stat-value text-lime">{completedCount}</div>
          <div className="stat-label">of {exercises.length} done</div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--solar-amber)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Flame size={20} />
            {totalBurned}
          </div>
          <div className="stat-label">kcal burned</div>
        </div>
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 16 }}>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{
              width: `${(completedCount / exercises.length) * 100}%`,
              background: 'linear-gradient(90deg, var(--bio-lime), #4ade80)',
            }}
          />
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
          {Math.round((completedCount / exercises.length) * 100)}% completed today
        </div>
      </div>

      {/* Checklist */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {exercises.map((ex) => (
          <div
            key={ex.id}
            className="checklist-item"
            onClick={() => toggle(ex.id)}
          >
            <div className={`checklist-checkbox ${ex.done ? 'checked' : ''}`}>
              {ex.done && <Check size={14} color="var(--canvas-deep)" strokeWidth={3} />}
            </div>
            <span style={{ fontSize: 16, marginRight: 8 }}>{ex.icon}</span>
            <span className={`checklist-label ${ex.done ? 'checked' : ''}`}>{ex.name}</span>
            <span className="checklist-cal">{ex.done ? `-${ex.caloriesPer}` : ex.caloriesPer} kcal</span>
          </div>
        ))}
      </div>
    </div>
  );
}
