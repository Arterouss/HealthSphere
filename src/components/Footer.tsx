'use client';

import { Heart, Code, Sparkles, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      padding: '32px 24px',
      marginTop: '60px',
      borderTop: '1px solid rgba(255, 255, 255, 0.06)',
      background: 'rgba(7, 10, 18, 0.6)',
      backdropFilter: 'blur(20px)',
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        alignItems: 'center',
      }}>
        {/* Top Section */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="var(--bio-lime)" />
            <span style={{
              fontSize: '18px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, var(--bio-lime), var(--cyber-cyan))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              HealthSphere
            </span>
          </div>

          {/* Divider */}
          <div style={{
            width: '1px',
            height: '24px',
            background: 'rgba(255, 255, 255, 0.1)',
          }} />

          {/* Links */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <a
              href="https://github.com/Arterouss/HealthSphere"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                fontSize: '13px',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
            >
              <ExternalLink size={16} />
              View Source
            </a>

            <a
              href="https://github.com/Arterouss"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                color: 'rgba(255, 255, 255, 0.5)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)';
              }}
            >
              <Code size={14} />
              @Arterouss
            </a>
          </div>
        </div>

        {/* Middle Section - Tech Stack */}
        <div style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          fontSize: '11px',
          color: 'rgba(255, 255, 255, 0.35)',
        }}>
          <span style={{
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}>
            Next.js 15
          </span>
          <span style={{
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}>
            React 19
          </span>
          <span style={{
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}>
            TypeScript
          </span>
          <span style={{
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}>
            Tailwind CSS
          </span>
          <span style={{
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(168, 85, 247, 0.08)',
            border: '1px solid rgba(168, 85, 247, 0.15)',
            color: 'var(--deep-lavender)',
          }}>
            AI Powered
          </span>
        </div>

        {/* Bottom Section */}
        <div style={{
          textAlign: 'center',
          fontSize: '12px',
          color: 'rgba(255, 255, 255, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <span>Built with</span>
          <Heart size={12} color="var(--pulse-rose)" fill="var(--pulse-rose)" />
          <span>by Arterouss</span>
          <span style={{ margin: '0 4px', color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
          <span>© {new Date().getFullYear()} HealthSphere</span>
        </div>

        {/* Subtle tagline */}
        <div style={{
          fontSize: '11px',
          color: 'rgba(255, 255, 255, 0.25)',
          fontStyle: 'italic',
        }}>
          Personal Health Operating System — VisionOS Inspired
        </div>
      </div>
    </footer>
  );
}
