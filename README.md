# HOLYWATER Quiz

Mobile-first quiz application for discovering reading preferences. Built with Next.js 16, React 19, and TypeScript.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.1 | App Router, file-based routing |
| [React](https://react.dev/) | 19.2 | UI components, React Compiler enabled |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first styling |
| [Biome](https://biomejs.dev/) | 2.2 | Linting and formatting |
| [Bun](https://bun.sh/) | latest | Package manager and runtime |
| [Husky](https://typicode.github.io/husky/) | 9.x | Git hooks |

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed (`curl -fsSL https://bun.sh/install | bash`)

### Installation

```bash
bun install
```

### Development

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) -- the app redirects to `/quiz/1`.

### Production

```bash
bun run build
bun run start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (QuizProvider, Geist font, global styles)
│   ├── page.tsx                # Redirects to /quiz/1
│   ├── globals.css             # Tailwind v4 import, base styles
│   ├── quiz/[id]/page.tsx      # Dynamic quiz question page
│   ├── loader/page.tsx         # Animated circular progress (5s)
│   ├── email/page.tsx          # Email input with validation
│   └── thank-you/page.tsx      # Download CSV, retake quiz
├── components/
│   ├── quiz/
│   │   ├── QuizHeader.tsx      # Back button, step counter, progress bar
│   │   ├── QuestionTitle.tsx   # Title with highlighted word support
│   │   ├── SingleSelect.tsx    # Vertical list / horizontal grid layouts
│   │   ├── MultipleSelect.tsx  # Checkbox list with toggle
│   │   ├── BubbleSelect.tsx    # Circular chip selector (wrap grid)
│   │   └── QuizFooter.tsx      # "Next" button (disabled/enabled states)
│   └── ui/
│       └── CircularProgress.tsx # SVG circular loader with percentage
├── hooks/
│   └── useRequireQuiz.ts       # Route guard hooks (language, email)
└── lib/
    ├── quiz/
    │   ├── types.ts            # Locale, Question, QuizState interfaces
    │   ├── questions.ts        # 5 questions definition + branching logic
    │   ├── getNextQuestion.ts  # Next/previous question navigation
    │   ├── QuizProvider.tsx    # React Context with localStorage sync
    │   └── constants.ts        # Storage key, timings, regex
    ├── i18n/
    │   ├── translations.ts     # EN, FR, DE, ES translation dictionaries
    │   └── useTranslation.ts   # t(key) hook
    ├── storage/
    │   └── quizStorage.ts      # localStorage read/write/clear
    ├── csv/
    │   └── export.ts           # CSV generation and download
    └── theme/
        └── colors.ts           # Color palette and gradient definitions
```

## Routes

| Route | Page | Description |
|---|---|---|
| `/` | `page.tsx` | Server redirect to `/quiz/1` |
| `/quiz/[id]` | `quiz/[id]/page.tsx` | Quiz questions 1 through 5 |
| `/loader` | `loader/page.tsx` | 5-second animated progress screen |
| `/email` | `email/page.tsx` | Email capture with validation |
| `/thank-you` | `thank-you/page.tsx` | Results page: CSV download + retake |

## Quiz Flow

```mermaid
flowchart TD
    Start["/"] --> Q1["/quiz/1 -- Language"]
    Q1 --> Q2["/quiz/2 -- Gender"]
    Q2 --> Q3["/quiz/3 -- Age"]
    Q3 --> Q4["/quiz/4 -- Book dislikes"]
    Q4 --> Q5["/quiz/5 -- Favorite topics"]
    Q5 --> Loader["/loader -- 5s progress"]
    Loader --> Email["/email -- Email input"]
    Email --> ThankYou["/thank-you -- CSV + Retake"]
    ThankYou -->|Retake| Q1

    Q3 -.->|"age determines available topics"| Q5
```

## Architecture

### State Management

Quiz state is managed via **React Context** (`QuizProvider`) and persisted to **localStorage**. No external state libraries are used.

- `QuizProvider` wraps the entire app in `layout.tsx`
- State hydrates from `localStorage` on mount, avoiding SSR mismatches
- Every state change is saved to `localStorage` automatically
- `isHydrated` flag prevents rendering until client-side state is loaded

### Internationalization

A lightweight embedded dictionary approach instead of `next-intl` or `react-i18next`:

- Language is selected at quiz step 1 (not URL-based or browser-detected)
- All translations live in `translations.ts` as a static object (EN, FR, DE, ES)
- Question options store `label` per locale directly in the data definition
- `useTranslation(locale)` hook returns a `t(key)` function with dot-path access

### Route Guards

Two custom hooks protect pages from being accessed out of order:

- `useRequireLanguage()` -- redirects to `/quiz/1` if no language is set (used on `/loader`, `/email`)
- `useRequireEmail()` -- redirects to `/email` if no email is set (used on `/thank-you`)

### Branching Logic

Question 5 ("Favorite topics") dynamically filters options based on the answer to Question 3 ("Age"):

| Age Range | Available Topics |
|---|---|
| 18-29 | All 7 (Werewolf, Action, Romance, Young Adult, Bad Boy, Royal Obsession, Billionaire) |
| 30-39 | 5 (excludes Young Adult, Bad Boy) |
| 40-49 | 5 (excludes Young Adult, Bad Boy) |
| 50+ | 4 (excludes Young Adult, Bad Boy, Werewolf) |

Implemented via `getOptions(answers)` on the question definition, which reads the previous answers map.

### React Compiler

Enabled in `next.config.ts` via `reactCompiler: true`. Automatically optimizes re-renders without manual `useMemo`/`useCallback` in most cases.

## Components

### Question Layouts

| Component | Layout | Selection | Used In |
|---|---|---|---|
| `SingleSelect` | Vertical list | Single, auto-advance | Q1 (Language), Q3 (Age) |
| `SingleSelect` | Horizontal grid (3 cols) | Single, auto-advance | Q2 (Gender, with emoji) |
| `MultipleSelect` | Vertical checkbox list | Multi, manual "Next" | Q4 (Book dislikes) |
| `BubbleSelect` | Wrap grid of circles | Multi, max 3, manual "Next" | Q5 (Topics, with emoji) |

### UI Highlights

- **QuestionTitle** -- supports highlighted words with custom colors (e.g., "hate" rendered in accent pink)
- **CircularProgress** -- SVG-based ring with gradient stroke, percentage counter, configurable duration
- **QuizHeader** -- progress bar (CSS gradient), back navigation, step counter (e.g., "3/5")
- **QuizFooter** -- full-width gradient button with disabled state styling

## Features

- 4 languages (English, French, German, Spanish)
- 3 distinct question layouts (vertical, grid, bubble)
- Single-select with 300ms animation + auto-advance
- Multi-select with checkbox toggle and "Next" button
- Age-based branching logic for topic filtering
- Highlighted words in question titles
- Email validation with inline error messages
- CSV export of all quiz answers
- Retake quiz (clears state and restarts)
- Refresh-safe state via localStorage
- Mobile-first responsive design (max-width 448px container)

## Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start Next.js development server |
| `bun run build` | Create production build |
| `bun run start` | Start production server |
| `bun run lint` | Run Biome linter checks |
| `bun run format` | Format code with Biome |

## Linting and Formatting

- **Biome** handles both linting and formatting (replaces ESLint + Prettier)
- **Husky** runs a `pre-commit` hook via **lint-staged**
- On commit, staged `*.{js,ts,jsx,tsx}` files are auto-formatted and linted
- Staged `*.{json,md,yml,yaml,css,scss}` files are auto-formatted
