'use client';

import { useState } from 'react';
import { Apple, Plus, X, Flame } from 'lucide-react';

interface Meal {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

const DAILY_GOALS = { calories: 2400, protein: 150, carbs: 250, fat: 80, fiber: 30 };

const defaultMeals: Meal[] = [
  { name: 'Oatmeal & Berries', calories: 350, protein: 12, carbs: 55, fat: 8, fiber: 6 },
  { name: 'Grilled Chicken Salad', calories: 520, protein: 42, carbs: 25, fat: 18, fiber: 8 },
  { name: 'Protein Shake', calories: 280, protein: 35, carbs: 20, fat: 6, fiber: 2 },
  { name: 'Rice & Salmon Bowl', calories: 700, protein: 38, carbs: 80, fat: 22, fiber: 5 },
];

function getMealsFromStorage(): Meal[] {
  if (typeof window === 'undefined') return defaultMeals;
  const saved = localStorage.getItem('hs-meals');
  const savedDate = localStorage.getItem('hs-meals-date');
  const today = new Date().toDateString();
  if (saved && savedDate === today) {
    return JSON.parse(saved);
  }
  localStorage.setItem('hs-meals-date', today);
  localStorage.setItem('hs-meals', JSON.stringify(defaultMeals));
  return defaultMeals;
}

export default function NutritionCard() {
  const [meals, setMeals] = useState<Meal[]>(getMealsFromStorage);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '', fiber: '' });

  const totals = meals.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      carbs: acc.carbs + m.carbs,
      fat: acc.fat + m.fat,
      fiber: acc.fiber + m.fiber,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  const addMeal = () => {
    if (!form.name || !form.calories) return;
    const newMeal: Meal = {
      name: form.name,
      calories: parseInt(form.calories) || 0,
      protein: parseInt(form.protein) || 0,
      carbs: parseInt(form.carbs) || 0,
      fat: parseInt(form.fat) || 0,
      fiber: parseInt(form.fiber) || 0,
    };
    const updated = [...meals, newMeal];
    setMeals(updated);
    localStorage.setItem('hs-meals', JSON.stringify(updated));
    setForm({ name: '', calories: '', protein: '', carbs: '', fat: '', fiber: '' });
    setShowModal(false);
  };

  const macros = [
    { label: 'Protein', value: totals.protein, goal: DAILY_GOALS.protein, unit: 'g', color: 'var(--bio-lime)' },
    { label: 'Carbs', value: totals.carbs, goal: DAILY_GOALS.carbs, unit: 'g', color: 'var(--solar-amber)' },
    { label: 'Fat', value: totals.fat, goal: DAILY_GOALS.fat, unit: 'g', color: 'var(--pulse-rose)' },
    { label: 'Fiber', value: totals.fiber, goal: DAILY_GOALS.fiber, unit: 'g', color: 'var(--deep-lavender)' },
  ];

  return (
    <>
      <div className="spatial-glass glow-amber card-content">
        <div className="card-header">
          <div className="card-title">
            <Apple size={18} color="var(--solar-amber)" />
            <span>Nutrition &amp; Macros</span>
          </div>
          <div className="card-badge" style={{ color: 'var(--solar-amber)' }}>
            {meals.length} meals
          </div>
        </div>

        {/* Calorie counter */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
            <span className="stat-value text-amber">{totals.calories.toLocaleString()}</span>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 16 }}>/ {DAILY_GOALS.calories.toLocaleString()} kcal</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min(100, (totals.calories / DAILY_GOALS.calories) * 100)}%`,
                background: 'linear-gradient(90deg, var(--solar-amber), #fbbf24)',
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
              {Math.round((totals.calories / DAILY_GOALS.calories) * 100)}% consumed
            </span>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
              {Math.max(0, DAILY_GOALS.calories - totals.calories)} remaining
            </span>
          </div>
        </div>

        {/* Macro bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
          {macros.map((m) => (
            <div key={m.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{m.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: m.color }}>
                  {m.value}{m.unit} / {m.goal}{m.unit}
                </span>
              </div>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${Math.min(100, (m.value / m.goal) * 100)}%`,
                    background: m.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Quick action */}
        <button className="action-btn action-btn-amber" onClick={() => setShowModal(true)} style={{ width: '100%', justifyContent: 'center' }}>
          <Plus size={14} />
          + Log Meal
        </button>
      </div>

      {/* Log Meal Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Flame size={20} color="var(--solar-amber)" />
                Log Meal
              </h3>
              <button
                onClick={() => setShowModal(false)}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            <input
              placeholder="Meal name (e.g. Grilled Chicken)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <input placeholder="Calories (kcal)" type="number" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} />
              <input placeholder="Protein (g)" type="number" value={form.protein} onChange={(e) => setForm({ ...form, protein: e.target.value })} />
              <input placeholder="Carbs (g)" type="number" value={form.carbs} onChange={(e) => setForm({ ...form, carbs: e.target.value })} />
              <input placeholder="Fat (g)" type="number" value={form.fat} onChange={(e) => setForm({ ...form, fat: e.target.value })} />
              <input placeholder="Fiber (g)" type="number" value={form.fiber} onChange={(e) => setForm({ ...form, fiber: e.target.value })} />
            </div>
            <div className="modal-actions">
              <button className="action-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="action-btn action-btn-amber" onClick={addMeal}>Add Meal</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
