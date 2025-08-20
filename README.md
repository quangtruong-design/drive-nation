# Drive Nation Launcher

A pixel-perfect Next.js game launcher UI built with TailwindCSS, designed to match the Figma specifications exactly.

## Features

- **Pixel-Perfect Design**: Matches Figma design specifications with exact spacing, colors, and typography
- **Responsive Layout**: Adapts to desktop, tablet, and mobile screens as per design specs
- **Reusable Components**: Modular UI components for consistent design patterns
- **Smooth Animations**: Hover, active, and focus states with smooth transitions
- **Modern UI**: Glass morphism effects and backdrop blur for contemporary aesthetics

## Component Structure

### Core Components

- `GameLauncher.tsx` - Main launcher container and navigation logic
- `LauncherPlay.tsx` - Main launcher screen with DRIVE button
- `LauncherNews.tsx` - News section with article grid layout
- `LetsDriveUI.tsx` - Game mode selection screen

### UI Components

- `Button.tsx` - Reusable button component with multiple variants
- `Card.tsx` - Card component for news items and game modes
- `Navigation.tsx` - Sidebar navigation with active states
- `ResponsiveContainer.tsx` - Responsive layout container

## Design System

### Colors

- Primary: `#000000` (Black)
- Secondary: `#ffce00` (Yellow)
- Background: Transparent with backdrop blur
- Text: White with proper contrast

### Typography

- Font Weight: Black (900) for headings
- Letter Spacing: Wide tracking for better readability
- Text Shadows: Applied for better contrast on backgrounds

### Spacing

- Consistent 24px (6rem) sidebar width
- 32px (8rem) content margins
- 20px border radius for cards
- 80px border radius for main buttons

### Animations

- 200ms transition duration for smooth interactions
- Scale transforms on hover (1.02x for cards, 1.05x for buttons)
- Backdrop blur effects for glass morphism

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Responsive Behavior

The launcher adapts to different screen sizes:

- **Desktop (1920x1080+)**: Full layout with sidebars and centered content
- **Tablet (768px-1024px)**: Adjusted margins and spacing
- **Mobile (320px-768px)**: Stacked layout with touch-friendly interactions

## Component Usage

### Button Component

```tsx
import Button from "./components/ui/Button";

<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>;
```

### Card Component

```tsx
import Card from "./components/ui/Card";

<Card variant="news" className="p-6" onClick={handleClick}>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>;
```

### Navigation Component

```tsx
import Navigation from "./components/ui/Navigation";
import { Newspaper, Calendar } from "lucide-react";

<Navigation
  items={[
    { icon: Newspaper, onClick: handleNews, label: "News", isActive: true },
    { icon: Calendar, onClick: handleEvents, label: "Events" },
  ]}
/>;
```

## Figma Design Reference

This implementation is based on the Figma design: [Drive Nation Launcher](https://www.figma.com/design/4nO8D69klQm3RlZomfNEzc/Drive-Nation-Launcher?node-id=0-1&t=O0dNYqXJYWSYNWQA-1)

All spacing, colors, typography, and component sizes match the design specifications exactly.

## Technologies Used

- **Next.js 15** - React framework
- **TailwindCSS 4** - Utility-first CSS framework
- **TypeScript** - Type safety
- **Lucide React** - Icon library
- **clsx & tailwind-merge** - Class name utilities

## Development

The project uses modern development practices:

- TypeScript for type safety
- ESLint for code quality
- TailwindCSS for styling
- Component-based architecture
- Responsive design principles

## License

This project is part of the Drive Nation game launcher interface.
