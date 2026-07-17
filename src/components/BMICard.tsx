'use client';

import { useState } from 'react';
import { Scale, Ruler, Activity } from 'lucide-react';

function getBMICategory(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: 'Underweight', color: 'var(--cyber-cyan)' };
  if (bmi < 25) return { label: 'Normal', color: 'var(--bio-lime)' };
  if (bmi < 30) return { label: 'Overweight', color: 'var(--solar-amber)' };
  return { label: 'Obese', color: 'var(--pulse-rose)' };
}

function getInitialWeight(): number {
  if (typeof window === 'undefined') return 70;
  const saved = localStorage.getItem('hs-weight');
  return saved ? parseFloat(saved) : 70;
}

function getInitialHeight(): number {
  if (typeof window === 'undefined') return 175;
  const saved = localStorage.getItem('hs-height');
  return saved ? parseFloat(saved) : 175;
}

export default function BMICard() {
  const [weight, setWeight] = useState(getInitialWeight);
  const [height, setHeight] = useState(getInitialHeight);

  const bmi = weight / Math.pow(height / 100, 2);
  const category = getBMICategory(bmi);

  const handleWeight = (val: number) => {
    setWeight(val);
    localStorage.setItem('hs-weight', String(val));
  };

  const handleHeight = (val: number) => {
    setHeight(val);
    localStorage.setItem('hs-height', String(val));
  };

  // BMI gauge position (15-40 range mapped to 0-100%)
  const gaugePos = Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100));

  return (
    <div className="spatial-glass card-content" style={{
      boxShadow: `var(--glass-shadow), 0 0 30px ${category.color}15, inset 0 0 30px ${category.color}03`,
    }}>
      <div className="card-header">
        <div className="card-title">
          <Scale size={18} color={category.color} />
          <span>Weight &amp; BMI</span>
        </div>
        <div className="card-badge" style={{ color: category.color, borderColor: `${category.color}30` }}>
          {category.label}
        </div>
      </div>

      {/* BMI Display */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 48, fontWeight: 800, color: category.color, lineHeight: 1 }}>
          {bmi.toFixed(1)}
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
          Body Mass Index
        </div>
      </div>

      {/* BMI Gauge */}
      <div style={{ marginBottom: 24, position: 'relative' }}>
        <div style={{
          height: 8,
          borderRadius: 4,
          background: 'linear-gradient(90deg, var(--cyber-cyan) 0%, var(--bio-lime) 28%, var(--solar-amber) 60%, var(--pulse-rose) 100%)',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            top: -4,
            left: `${gaugePos}%`,
            transform: 'translateX(-50%)',
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: 'white',
            boxShadow: `0 2px 8px rgba(0,0,0,0.3), 0 0 12px ${category.color}50`,
            transition: 'left 0.5s cubic-bezier(0.4,0,0.2,1)',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
          {['15', '18.5', '25', '30', '40'].map((v) => (
            <span key={v} style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{v}</span>
          ))}
        </div>
      </div>

      {/* Weight Slider */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
            <Activity size={14} />
            Weight
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>
            {weight} kg
          </span>
        </div>
        <input
          type="range"
          className="slider-input"
          min={30}
          max={200}
          step={0.5}
          value={weight}
          onChange={(e) => handleWeight(parseFloat(e.target.value))}
          style={{
            background: `linear-gradient(90deg, ${category.color} 0%, ${category.color} ${((weight - 30) / 170) * 100}%, rgba(255,255,255,0.08) ${((weight - 30) / 170) * 100}%)`,
          }}
        />
      </div>

      {/* Height Slider */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
            <Ruler size={14} />
            Height
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>
            {height} cm
          </span>
        </div>
        <input
          type="range"
          className="slider-input"
          min={100}
          max={220}
          step={1}
          value={height}
          onChange={(e) => handleHeight(parseFloat(e.target.value))}
          style={{
            background: `linear-gradient(90deg, var(--cyber-cyan) 0%, var(--cyber-cyan) ${((height - 100) / 120) * 100}%, rgba(255,255,255,0.08) ${((height - 100) / 120) * 100}%)`,
          }}
        />
      </div>
    </div>
  );
}
