# ⚡ HealthSphere — Personal Health Operating System

A revolutionary, **jaw-dropping** spatial wellness dashboard built with Next.js 15, featuring real-time biometric tracking, interactive 3D-inspired UI elements, and an AI-powered wellness coach with streaming responses.

![HealthSphere Dashboard](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)

---

## 🎨 Design Philosophy: Spatial Vision-OS Prismatic Orbit

Inspired by **Apple Vision Pro** and top-tier wellness apps (WHOOP, Oura, Gyroscope), HealthSphere delivers:

- **Spatial Glass Panels** — Holographic opal glassmorphism with subtle pearlescent reflections
- **Dynamic Atmospheric Canvas** — Prismatic aurora gradients that reflect biological time of day
- **Central Orbital Navigation** — A pulsing Vital Sphere with planetary satellites representing 5 health pillars
- **Zero-Reload Interactivity** — Every card features live controls with instant visual feedback
- **Biometric Vitality Accents** — Color-coded health dimensions with real-time state animations

---

## 🌟 Core Features

### 1. **Central Vital Sphere Dashboard**

- Glowing radial health score (0-100) with orbital planetary navigation
- Click satellites to filter dashboard by pillar: Sleep, Hydration, Nutrition, Activity, Mood

### 2. **Interactive Bento Modules**

#### 💧 **Hydration Tracker**

- Live animated water fill level with wave effects
- Quick-action buttons: `+250ml Glass` and `+500ml Bottle`
- Instant ripple animations on water addition

#### 🌙 **Sleep & Recovery**

- Interactive chart showing hours slept, quality percentage, and deep/REM breakdowns
- Weekly sleep trend visualization with Recharts
- Sleep stage analysis (Deep, REM, Light, Awake)

#### 🍎 **Nutrition & Macros**

- Live calorie counter with daily goal tracking
- Real-time macro progress bars (Protein, Carbs, Fat, Fiber)
- Modal-based meal logging system

#### 🏋️ **Activity & Workout Planner**

- Interactive workout checklist with live calorie burn calculations
- Streak badges and completion percentage tracking
- Five preset exercises with custom icons

#### 🧘 **Mindfulness & Breathing Timer**

- One-click `1-Min Focus Breathe` with expandable breathing circle
- Animated breathing phases: Inhale (4s) → Hold (4s) → Exhale (4s)
- Cycle progress indicators with soothing visual feedback

#### 💖 **Mood & Journal**

- Five emoji mood buttons with glow effects on selection
- Weekly mood streak visualization
- Dynamic background tinting based on selected mood

#### ⚖️ **Weight & BMI Calculator**

- Interactive sliders for weight (kg) and height (cm)
- Real-time BMI calculation with color-coded health zones
- Animated gauge indicator

### 3. **Floating AI Wellness Coach**

- Real-time streaming chat powered by **9Router / TokenGo API**
- Analyzes live health state (sleep, hydration, calories, mood)
- Provides personalized workout plans, dietary advice, and health insights
- Chunk-by-chunk streaming for instant response delivery

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router, React 19, TypeScript)
- **Styling:** Vanilla CSS with Tailwind CSS 4 utility classes
- **Icons:** Lucide React
- **Charts:** Recharts
- **AI Integration:** 9Router / TokenGo API (DeepSeek v4 Pro or Claude Sonnet 4.5)
- **State Management:** React useState + localStorage persistence

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ and npm
- **9Router** or **TokenGo API** running locally (for AI Coach)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd HealthSphere

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Production Build

```bash
npm run build
npm start
```

---

## 🤖 AI Coach Configuration

The AI Wellness Coach requires a local AI inference API endpoint. HealthSphere is pre-configured for **9Router** or **TokenGo**.

### Option 1: 9Router (Recommended)

1. Download and run [9Router](https://github.com/9Routers/9Router)
2. Start the local server (default: `http://localhost:20128/v1`)
3. The AI Coach will automatically connect

### Option 2: TokenGo / Custom Endpoint

Create a `.env.local` file in the project root:

```env
AI_ENDPOINT=http://localhost:20128/v1
AI_MODEL=deepseek/deepseek-v4-pro
AI_API_KEY=sk-your-api-key-here
```

**Supported Models:**

- `deepseek/deepseek-v4-pro` (Default, fast & smart)
- `kr/claude-sonnet-4.5` (Premium reasoning)
- Any OpenAI-compatible endpoint

### API Route Implementation

The AI Coach uses **Server-Sent Events (SSE)** for streaming. The API route at [`/api/ai-coach/route.ts`](src/app/api/ai-coach/route.ts) handles:

- Streaming chunk-by-chunk responses
- User-Agent header injection for Cloudflare bypass
- Automatic error handling and reconnection

---

## 📂 Project Structure

```
HealthSphere/
├── src/
│   ├── app/
│   │   ├── api/ai-coach/route.ts    # AI streaming endpoint
│   │   ├── globals.css              # Spatial design system
│   │   ├── layout.tsx               # Root layout with metadata
│   │   └── page.tsx                 # Main dashboard orchestrator
│   └── components/
│       ├── Header.tsx               # Live date/time header with streaks
│       ├── SpatialOrbitDeck.tsx     # Central health score sphere + satellites
│       ├── WaterCard.tsx            # Hydration tracker with wave animation
│       ├── SleepCard.tsx            # Sleep quality chart
│       ├── NutritionCard.tsx        # Calorie & macro tracker with modal
│       ├── ActivityCard.tsx         # Workout checklist
│       ├── MindfulnessCard.tsx      # Breathing timer with animation
│       ├── MoodCard.tsx             # Mood selector with weekly streak
│       ├── BMICard.tsx              # Weight/height BMI calculator
│       └── AICoachDrawer.tsx        # AI chat drawer with streaming
├── public/                          # Static assets
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🎯 Key Design Patterns

### 1. **Lazy State Initialization**

Components use lazy initializers to avoid ESLint warnings and improve performance:

```typescript
const [data, setData] = useState(() => getFromLocalStorage());
```

### 2. **Local Storage Persistence**

All health data persists daily with date-stamped keys:

```typescript
localStorage.setItem("hs-water-date", new Date().toDateString());
localStorage.setItem("hs-water", "1500");
```

### 3. **CSS-Only Animations**

No JS animation libraries — pure CSS keyframes for performance:

- `@keyframes sphere-spin` — Orbital ring rotation
- `@keyframes wave-flow` — Water wave effect
- `@keyframes breathe-in/out` — Breathing circle expansion
- `@keyframes aurora-drift` — Background ambient movement

### 4. **Streaming API Integration**

The AI Coach uses ReadableStream for real-time token streaming:

```typescript
const reader = res.body?.getReader();
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  // Process chunk...
}
```

---

## 🎨 Color Palette

| Color             | Hex       | Usage                  |
| ----------------- | --------- | ---------------------- |
| **Bio-Lime**      | `#a3e635` | Activity, Health Score |
| **Cyber Cyan**    | `#00f2fe` | Hydration, Water       |
| **Deep Lavender** | `#a855f7` | Sleep, Mindfulness     |
| **Solar Amber**   | `#f59e0b` | Nutrition, Calories    |
| **Pulse Rose**    | `#ec4899` | Mood, Heart Rate       |
| **Canvas Deep**   | `#070a12` | Background Base        |

---

## 📱 Responsive Design

HealthSphere is fully responsive:

- **Desktop (1400px+):** 3-column grid layout
- **Tablet (768px-1200px):** 2-column grid
- **Mobile (<768px):** Single column with optimized orbital deck

---

## 🔒 Privacy & Data

- **100% Local-First:** All health data stored in browser localStorage
- **No External Trackers:** Zero analytics or third-party scripts
- **AI Privacy:** AI conversations can be configured to use local models only

---

## 🧪 Development Commands

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 🌟 Future Enhancements

- [ ] Apple Health / Google Fit integration
- [ ] Export health reports as PDF
- [ ] Multi-user profiles
- [ ] Dark/Light theme toggle
- [ ] Wearable device sync (Oura, WHOOP, Fitbit)
- [ ] Voice commands for AI Coach
- [ ] Custom workout builder
- [ ] Meal scanner with AI recognition

---

## 📄 License

MIT License — Free to use, modify, and distribute.

---

## 🙏 Acknowledgments

- **Design Inspiration:** Apple Vision Pro, WHOOP, Oura, Gyroscope
- **Icons:** [Lucide](https://lucide.dev)
- **Charts:** [Recharts](https://recharts.org)
- **AI:** [9Router](https://github.com/9Routers/9Router) / [TokenGo](https://tokengo.com)

---

**Built with ❤️ and a commitment to world-class wellness technology.**

For questions or support, open an issue on GitHub.
