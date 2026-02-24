# Frontend Assignment -- React + Mantine UI

## Overview

This project is a responsive web application built using **React**,
**Vite**, and **Mantine UI**, based on the provided Figma design. The
implementation focuses on design accuracy, responsiveness, clean
component architecture, and Mantine-first styling.

## Tech Stack

-   React (with TypeScript)
-   Vite
-   Mantine UI
-   Tabler Icons
-   CSS (minimal, only where Mantine cannot handle edge cases)

## Features

-   Pixel-accurate implementation based on Figma
-   Fully responsive (desktop, tablet, mobile)
-   Reusable component architecture
-   Mantine theme system for consistent styling
-   Newsletter email validation (simple state management)
-   Accessible and clean UI components

## Project Structure

    src/
      components/
        FeatureCard.tsx
        TeamCard.tsx

      sections/
        HeaderHero.tsx
        AffordablePackages.tsx
        TeamCarousel.tsx
        Newsletter.tsx
        Footer.tsx

      pages/
        HomePage.tsx

      theme.ts
      main.tsx
      App.tsx

## Setup Instructions

### 1. Install dependencies

``` bash
npm install
```

### 2. Run development server

``` bash
npm run dev
```

The app will start at:

    http://localhost:5173

### 3. Build for production (optional)

``` bash
npm run build
```

## Design Implementation Notes

-   Mantine components were used for all UI elements.
-   Mantine theme system ensures color and typography consistency.
-   Minimal custom CSS was used only for carousel scroll snapping and
    hover animation.
-   Layout is fully responsive across breakpoints.

## Author

Frontend Assignment Submission
