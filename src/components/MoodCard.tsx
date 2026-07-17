'use client';

import { useState } from 'react';
import { Heart, TrendingUp } from 'lucide-react';

interface MoodEntry {
  emoji: string;
  label: string;
  tintClass: string;
  color: string;
}

const moods: MoodEntry[] = [
  { emoji: '🤩', label: 'Amazing', tintClass: 'mood-tint-amazing', color: 'var(--bio-lime)' },
  { emoji: '😊', label: 'Good', tintClass: 'mood-tint-good', color: 'var(--cyber-cyan)' },
  { emoji: '😐', label: 'Okay', tintClass: 'mood-tint-okay', color: 'var(--solar-amber)' },
  { emoji: '😔', label: 'Low', tintClass: 'mood-tint-low', color: 'var(--deep-lavender)' },
  { emoji: '😫', label: 'Rough', tintClass: 'mood-tint-bad', color: 'var(--pulse-rose)' },
];

function getSelectedMood(): number {
  if (typeof window === 'undefined') return -1;
  const saved = localStorage.getItem('hs-mood');
  const savedDate = localStorage.getItem('hs-mood-date');
  const today = new Date().toDateString();
  if (saved && savedDate === today) return parseInt(saved);
  return -1;
}

function getMoodHistory(): number[] {
  if (typeof window === 'undefined') return [0, 1, 0, 2, 1, 0, -1];
  const saved = localStorage.getItem('hs-mood-history');
  if (saved) return JSON.parse(saved);
  return [0, 1, 0, 2, 1, 0, -1];
}

export default function MoodCard({ onMoodChange }: { onMoodChange?: (tintClass: string) => void }) {
  const [selected, setSelected] = useState<number>(getSelectedMood);
  const [history] = useState<number[]>(getMoodHistory);

  const selectMood = (index: number) => {
    setSelected(index);
    localStorage.setItem('hs-mood', String(index));
    localStorage.setItem('hs-mood-date', new Date().toDateString());

    const updatedHistory = [...history.slice(1), index];
    localStorage.setItem('hs-mood-history', JSON.stringify(updatedHistory));

    if (onMoodChange) {
      onMoodChange(moods[index].tintClass);
    }
  };

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="spatial-glass glow-rose card-content">
      <div className="card-header">
        <div className="card-title">
          <Heart size={18} color="var(--pulse-rose)" />
          <span>Mood &amp; Journal</span>
        </div>
        {selected >= 0 && (
          <div className="card-badge" style={{ color: moods[selected].color }}>
            {moods[selected].label}
          </div>
        )}
      </div>

      {/* Mood selector */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
          How are you feeling today?
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          {moods.map((m, i) => (
            <button
              key={m.label}
              className={`mood-btn ${selected === i ? 'selected' : ''}`}
              onClick={() => selectMood(i)}
              style={selected === i ? {
                borderColor: m.color,
                background: `${m.color}15`,
                boxShadow: `0 0 20px ${m.color}30`,
              } : {}}
              title={m.label}
            >
              {m.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Weekly mood streak */}
      <div style={{
        paddingTop: 16,
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
          <TrendingUp size={14} />
          Weekly Mood Streak
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between' }}>
          {weekDays.map((day, i) => {
            const moodIdx = history[i];
            const mood = moodIdx >= 0 ? moods[moodIdx] : null;
            return (
              <div key={day} style={{ textAlign: 'center', flex: 1 }}>
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: mood ? `${mood.color}15` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${mood ? `${mood.color}30` : 'rgba(255,255,255,0.06)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                  margin: '0 auto 4px',
                }}>
                  {mood ? mood.emoji : '·'}
                </div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{day}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
