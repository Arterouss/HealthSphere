import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HealthSphere — Personal Health Operating System',
  description: 'Revolutionary spatial wellness dashboard with AI-powered health coaching. Track sleep, hydration, nutrition, activity, mood, and more in a stunning VisionOS-inspired interface.',
  keywords: ['health', 'wellness', 'fitness', 'tracker', 'AI coach', 'dashboard', 'biometric'],
  authors: [{ name: 'HealthSphere Team' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#070a12',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
