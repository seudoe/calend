<h1 style="text-align: center;">Infinite Year Calender</h1>

A simple calendar application built with React, TypeScript, and Tailwind CSS.

## Features

- **Historical Calendar Support** - Calculate and display calendars for any year starting from 400 AD
- Advanced leap year calculation and handling
- Automatic day positioning with custom algorithms
- Clean, responsive UI with Tailwind CSS
- Real-time calendar generation

## Upcoming Features

- **Global Holiday Integration** - Comprehensive holiday database covering 192+ countries and regions
- **Lunar Calendar Support** - Moon phase tracking with precise astronomical calculations
- **PDF Export & Generation** - Professional calendar printing with customizable layouts and themes


## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Day.js** - Date utilities

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Calendar Logic

The app includes sophisticated custom algorithms for:
- **Historical accuracy** - Calculates calendars from year 400 AD onwards
- Leap year detection with Gregorian calendar rules (`leapYr` function)
- First day of year calculation using iterative day counting (`getFirstDay` function)
- Month layout generation with precise day positioning (`infos` function)
- Dynamic day count per month including leap year February (`noOfDays` function)

## Project Structure

```
src/
├── pages/
│   └── Landing.tsx    # Main calendar component
├── App.tsx           # Root component
└── main.tsx          # Entry point
```