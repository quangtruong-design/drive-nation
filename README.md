# Drive Nation Game Launcher

A modern racing game launcher built with Next.js and React, generated from Figma designs.

## Features

- **Launcher Screen**: Main entry point with DRIVE button and navigation sidebar
- **Game Mode Selection**: Choose between Street Racing, Drift & Drag Racing, and Tokyo Team Rush
- **Responsive Design**: Built with Tailwind CSS for modern, responsive UI
- **Interactive Elements**: Clickable buttons and hover effects
- **Screen Navigation**: Seamless transitions between launcher and game mode selection

## Components

### GameLauncher
Main component that manages screen state and navigation between different UI screens.

### LauncherPlay
The main launcher screen featuring:
- Background racing image
- DRIVE button (centered)
- Left sidebar with play button and navigation icons
- Right sidebar with user profile and power button
- Account information display

### LetsDriveUI
Game mode selection screen featuring:
- "CHOSE MODE" header
- Three game mode cards (Street Racing, Drift & Drag Racing, Tokyo Team Rush)
- "LET'S DRIVE" title with tagline
- Navigation elements (Tab and BACK buttons)

### LauncherNews
News section featuring:
- Large "NEWS" title
- Featured news article with image placeholder
- Grid layout with multiple news items
- Interactive news cards with hover effects
- Navigation sidebar with active news state

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add required images to the `public/images` folder:
   - `banner.png` - Background banner image for all screens
   - `logo.png` - Drive Nation logo

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

- **Colors**: Update Tailwind classes to match your brand colors
- **Images**: Replace placeholder images with your actual game assets
- **Game Logic**: Implement actual game launching logic in the `handleGameModeSelect` function
- **Navigation**: Add routing to other game screens or external links

## Design Notes

This launcher was generated from Figma designs and includes:
- Exact color matches from the design (#ffce00 for yellow accents)
- Precise dimensions and spacing
- Hover effects and transitions
- Responsive layout considerations

## Next Steps

- Add actual game launching functionality
- Implement user authentication
- Add sound effects and animations
- Create additional game screens
- Add game settings and configuration options
