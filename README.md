# React + Tailwind CSS Project

A modern React application built with Vite, TypeScript, and Tailwind CSS.

## Features

- ⚡ **Vite** - Lightning-fast development with Hot Module Replacement (HMR)
- ⚛️ **React 18** - Modern React with TypeScript support
- 🎨 **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- 📦 **TypeScript** - Type-safe JavaScript development

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── App.tsx          # Main React component
├── main.tsx         # React entry point
├── style.css        # Tailwind CSS imports
└── assets/          # Static assets
    └── react.svg    # React logo
```

## Technologies Used

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Tailwind CSS Classes Used

The project demonstrates various Tailwind CSS utilities:

- Layout: `min-h-screen`, `container`, `mx-auto`, `px-4`, `py-8`
- Colors: `bg-gradient-to-br`, `from-blue-50`, `to-indigo-100`
- Typography: `text-6xl`, `font-bold`, `text-center`
- Spacing: `space-x-8`, `mb-8`, `p-6`
- Effects: `shadow-xl`, `rounded-2xl`, `hover:scale-110`
- Transitions: `transition-all`, `duration-300`

## Customization

You can customize the Tailwind configuration in `tailwind.config.js` and add custom styles in `src/style.css`.
