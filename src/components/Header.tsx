'use client';

import { useState, useEffect } from 'react';
import { Flame, Calendar, Clock, Zap } from 'lucide-react';

function getInitialStreak(): number {
  if (typeof window === 'undefined') return 7;
  const saved = localStorage.getItem('hs-streak');
  return saved ? parseInt(saved) : 7;
}

export default function Header() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [greeting, setGreeting] = useState('');
  const [streak] = useState(getInitialStreak);

  useEffect(() => {

    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
      setDate(now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }));

      const h = now.getHours();
      if (h < 12) setGreeting('Good Morning');
      else if (h < 17) setGreeting('Good Afternoon');
      else setGreeting('Good Evening');
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-left">
        <h1>⚡ HealthSphere</h1>
        <p>{greeting} — {date}</p>
      </div>
      <div className="header-right">
        <div className="header-stat">
          <Clock size={14} />
          <span>{time}</span>
        </div>
        <div className="header-stat">
          <Calendar size={14} />
          <span>Day {new Date().getDate()}</span>
        </div>
        <div className="header-stat" style={{ borderColor: 'rgba(245, 158, 11, 0.3)', color: 'var(--solar-amber)' }}>
          <Flame size={14} />
          <span>{streak}-Day Streak</span>
        </div>
        <div className="header-stat" style={{ borderColor: 'rgba(163, 230, 53, 0.3)', color: 'var(--bio-lime)' }}>
          <Zap size={14} />
          <span>PRIMED</span>
        </div>
      </div>
    </header>
  );
}
