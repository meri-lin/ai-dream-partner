# ✦ AI Dream Partner Generator

A modern, high-converting React UI for an AI-powered dream partner generator.

## Tech Stack

- **React 18** + **Vite**
- **TailwindCSS v3**
- **React Router v6**
- No backend — mock data only

## Project Structure

```
src/
├── components/
│   ├── BgOrbs.jsx        # Animated background orbs
│   ├── Navbar.jsx        # Fixed top navbar with logo
│   └── ProgressBar.jsx   # Animated quiz progress bar
├── context/
│   └── QuizContext.jsx   # Global state (answers, paid status)
├── data/
│   └── quiz.js           # Quiz questions + mock result data
├── pages/
│   ├── Landing.jsx       # Hero page with CTA
│   ├── Quiz.jsx          # 6-question quiz with animations
│   ├── Generating.jsx    # Loading animation page
│   ├── ResultPreview.jsx # Blurred locked preview + paywall
│   └── FullResult.jsx    # Full unlocked result
└── index.css             # Global styles + Tailwind + animations
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## User Journey

```
Landing → Quiz (6 questions) → Generating (fake AI delay) 
→ Result Preview (blurred/locked) → Unlock (€2.99 simulated) 
→ Full Result (image + profile + share)
```

## Key Design Decisions

- **Glassmorphism** dark theme with violet/pink gradient accents
- **Animated background orbs** for depth without complexity  
- **Step-by-step quiz** with progress dots and smooth transitions
- **Shimmer skeleton** loading states on locked preview
- **Simulated payment** via a 1.8s spinner → state toggle → navigate

## Customisation

- Edit questions in `src/data/quiz.js`
- Swap Unsplash image URLs in `mockResult` for your own assets
- Change brand colors in `index.css` (look for `#7c3aed` violet and `#db2777` pink)
- Wire up a real payment provider (Stripe, Paddle) in `ResultPreview.jsx`'s `handleUnlock`
