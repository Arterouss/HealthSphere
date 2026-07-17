'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import SpatialOrbitDeck from '@/components/SpatialOrbitDeck';
import WaterCard from '@/components/WaterCard';
import SleepCard from '@/components/SleepCard';
import NutritionCard from '@/components/NutritionCard';
import ActivityCard from '@/components/ActivityCard';
import MindfulnessCard from '@/components/MindfulnessCard';
import MoodCard from '@/components/MoodCard';
import BMICard from '@/components/BMICard';
import AICoachDrawer from '@/components/AICoachDrawer';
import Footer from '@/components/Footer';

type Pillar = 'all' | 'sleep' | 'hydration' | 'nutrition' | 'activity' | 'mood';

function calculateHealthScore(): number {
  // Simple scoring logic - in production this would be more sophisticated
  let score = 50; // base

  // Sleep (max +20)
  score += 18;

  // Hydration (max +15)
  if (typeof window !== 'undefined') {
    const water = parseInt(localStorage.getItem('hs-water') || '0');
    score += Math.min(15, (water / 3000) * 15);
  }

  // Nutrition (max +20)
  score += 15;

  // Activity (max +20)
  if (typeof window !== 'undefined') {
    const exercises = JSON.parse(localStorage.getItem('hs-exercises') || '[]') as Array<{ done: boolean }>;
    const completed = exercises.filter((e) => e.done).length;
    score += Math.min(20, (completed / 5) * 20);
  }

  // Mood (max +15)
  if (typeof window !== 'undefined') {
    const mood = parseInt(localStorage.getItem('hs-mood') || '-1');
    if (mood >= 0) score += [15, 12, 8, 5, 2][mood];
  }

  return Math.min(100, Math.round(score));
}

function getHealthStatus(score: number): string {
  if (score >= 90) return 'EXCEPTIONAL';
  if (score >= 80) return 'PRIMED & ENERGIZED';
  if (score >= 70) return 'STRONG & BALANCED';
  if (score >= 60) return 'GOOD FOUNDATION';
  if (score >= 50) return 'BUILDING UP';
  return 'NEEDS ATTENTION';
}

export default function HomePage() {
  const [activePillar, setActivePillar] = useState<Pillar>('all');
  const [moodTint, setMoodTint] = useState(() => {
    if (typeof window === 'undefined') return '';
    const mood = parseInt(localStorage.getItem('hs-mood') || '-1');
    if (mood >= 0) {
      const tints = ['mood-tint-amazing', 'mood-tint-good', 'mood-tint-okay', 'mood-tint-low', 'mood-tint-bad'];
      return tints[mood];
    }
    return '';
  });
  const [healthScore] = useState(() => calculateHealthScore());
  const [healthStatus] = useState(() => getHealthStatus(calculateHealthScore()));

  // Real-time health state for AI
  const healthState = {
    sleep: '7.5 hours (Excellent quality)',
    water: typeof window !== 'undefined'
      ? `${(parseInt(localStorage.getItem('hs-water') || '0') / 1000).toFixed(1)}L / 3L`
      : '0L / 3L',
    calories: '1,850 / 2,400 kcal',
    mood: typeof window !== 'undefined'
      ? ['Amazing', 'Good', 'Okay', 'Low', 'Rough'][parseInt(localStorage.getItem('hs-mood') || '-1')] || 'Not set'
      : 'Not set',
  };

  const showCard = (pillar: Pillar) => activePillar === 'all' || activePillar === pillar;

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Mood tint overlay */}
      {moodTint && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: -1 }} className={moodTint} />
      )}

      <Header />

      {/* Orbital Deck */}
      <SpatialOrbitDeck
        score={healthScore}
        status={healthStatus}
        activePillar={activePillar}
        onPillarChange={setActivePillar}
      />

      {/* Dashboard Grid */}
      <div className="dashboard-grid">
        {showCard('hydration') && <WaterCard />}
        {showCard('sleep') && <SleepCard />}
        {showCard('nutrition') && <NutritionCard />}
        {showCard('activity') && <ActivityCard />}
        {showCard('mood') && <MoodCard onMoodChange={setMoodTint} />}
        {showCard('all') && <MindfulnessCard />}
        {showCard('all') && <BMICard />}
      </div>

      {/* AI Coach */}
      <AICoachDrawer healthState={healthState} />

      {/* Footer */}
      <Footer />
    </div>
  );
}
