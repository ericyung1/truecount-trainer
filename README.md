# Blackjack True Count Trainer (Hi-Lo)

An interactive training tool for converting running count → true count using a stylized SVG discard tray visual. Optimized for both mobile and desktop.

## Architecture Overview

### Tech Stack
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Testing**: Vitest
- **Deployment**: Vercel-ready

### Project Structure

```
src/
├── core/
│   ├── domain/          # Core business logic
│   │   ├── trueCount.ts    # TC calculation (truncation toward zero)
│   │   ├── roundGenerator.ts # Random round generation
│   │   └── gameLogic.ts    # Game flow and validation
│   └── types/           # TypeScript interfaces
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── DiscardTray.tsx # SVG discard tray visualization
│   │   └── ...
│   └── game/            # Game-specific components
│       ├── GameBoard.tsx
│       ├── ModeSelector.tsx
│       └── ...
├── stores/              # Zustand state management
│   ├── gameStore.ts     # Game state
│   ├── settingsStore.ts # Settings (precision, etc.)
│   └── statsStore.ts    # Stats with local persistence
└── styles/              # Global styles
tests/
├── unit/                # Unit tests for domain logic
└── integration/         # Integration tests
```

### Key Design Decisions

1. **Separation of Concerns**: Core domain logic is isolated from UI components
2. **Type Safety**: Full TypeScript coverage for better maintainability
3. **Local Persistence**: Settings and stats stored in localStorage (no backend needed)
4. **Mobile-First**: Responsive design with touch-friendly interactions
5. **Performance**: Lightweight SVG graphics, minimal dependencies

## Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup
```bash
npm install
npm run dev          # Start development server
npm run test         # Run unit tests
npm run test:ui      # Run tests with UI
npm run build        # Build for production
```

### Game Features
- **6-deck game** with precision support (0.5 and 0.25 deck increments)
- **True Count calculation** with truncation toward zero (no rounding)
- **Two game modes**: Arcade (endless) and Time Trial (60s)
- **Instant feedback** with auto-advance
- **Local stats tracking** (accuracy, streaks, personal bests)
- **Stylized SVG discard tray** that grows vertically with discarded decks

## Implementation Phases

- ✅ **Phase 1**: Project structure and configuration
- 🔄 **Phase 2**: Core domain logic + unit tests
- 📋 **Phase 3**: SVG DiscardTray component
- 📋 **Phase 4**: Game modes and UX flow
- 📋 **Phase 5**: Settings and stats with persistence
- 📋 **Phase 6**: Polish and deploy readiness

## Domain Rules

### True Count Calculation
- Always truncate toward zero (no rounding)
- Examples: RC=7, remaining=4 → TC=1; RC=-7, remaining=4 → TC=-1
- Handle edge cases: RC=3, remaining=0.25 → TC=12

### Deck Management
- 6-deck game with precision-aware generation
- Never generate 0 remaining decks (minimum 0.25)
- Support 0.5 and 0.25 deck increments

### Game Flow
- Instant submit (Enter key on desktop, numeric keyboard on mobile)
- Immediate feedback with correct answer display on errors
- Auto-advance without extra taps or modals
