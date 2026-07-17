'use client';

import { Moon, Star, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

const weekData = [
  { day: 'Mon', hours: 7.2, quality: 85 },
  { day: 'Tue', hours: 6.8, quality: 78 },
  { day: 'Wed', hours: 8.1, quality: 95 },
  { day: 'Thu', hours: 7.5, quality: 90 },
  { day: 'Fri', hours: 6.5, quality: 72 },
  { day: 'Sat', hours: 8.5, quality: 96 },
  { day: 'Sun', hours: 7.5, quality: 92 },
];

const todaySleep = weekData[weekData.length - 1];
const avgHours = (weekData.reduce((a, b) => a + b.hours, 0) / weekData.length).toFixed(1);

function getQualityLabel(q: number) {
  if (q >= 90) return 'Excellent';
  if (q >= 75) return 'Good';
  if (q >= 60) return 'Fair';
  return 'Poor';
}

function getQualityColor(q: number) {
  if (q >= 90) return 'var(--bio-lime)';
  if (q >= 75) return 'var(--cyber-cyan)';
  if (q >= 60) return 'var(--solar-amber)';
  return 'var(--pulse-rose)';
}

export default function SleepCard() {
  return (
    <div className="spatial-glass glow-lavender card-content">
      <div className="card-header">
        <div className="card-title">
          <Moon size={18} color="var(--deep-lavender)" />
          <span>Sleep &amp; Recovery</span>
        </div>
        <div className="card-badge" style={{ color: getQualityColor(todaySleep.quality) }}>
          {getQualityLabel(todaySleep.quality)}
        </div>
      </div>

      {/* Main stats */}
      <div style={{ display: 'flex', gap: 32, marginBottom: 20 }}>
        <div>
          <div className="stat-value text-lavender">
            {todaySleep.hours}<span className="stat-unit">hrs</span>
          </div>
          <div className="stat-label">Last night</div>
        </div>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700, color: getQualityColor(todaySleep.quality) }}>
            {todaySleep.quality}%
          </div>
          <div className="stat-label">Quality score</div>
        </div>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>
            {avgHours}<span className="stat-unit">hrs</span>
          </div>
          <div className="stat-label">Weekly avg</div>
        </div>
      </div>

      {/* Sleep stage breakdown */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Deep', pct: 28, color: 'var(--deep-lavender)' },
          { label: 'REM', pct: 22, color: 'var(--cyber-cyan)' },
          { label: 'Light', pct: 42, color: 'rgba(255,255,255,0.3)' },
          { label: 'Awake', pct: 8, color: 'var(--pulse-rose)' },
        ].map((s) => (
          <div key={s.label} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{
              height: 6,
              borderRadius: 3,
              background: `${s.color}30`,
              marginBottom: 6,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                width: `${s.pct}%`,
                height: '100%',
                background: s.color,
                borderRadius: 3,
                position: 'absolute',
                left: 0,
                top: 0,
              }} />
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{s.label}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: s.color }}>{s.pct}%</div>
          </div>
        ))}
      </div>

      {/* Weekly chart */}
      <div style={{ height: 100 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weekData} barSize={20}>
            <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide domain={[0, 10]} />
            <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
              {weekData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={i === weekData.length - 1 ? 'var(--deep-lavender)' : 'rgba(168, 85, 247, 0.25)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer insights */}
      <div style={{
        display: 'flex',
        gap: 16,
        marginTop: 16,
        paddingTop: 16,
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          <Star size={12} color="var(--solar-amber)" />
          Best: Sat 8.5h
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          <TrendingUp size={12} color="var(--bio-lime)" />
          +12% vs last week
        </div>
      </div>
    </div>
  );
}
