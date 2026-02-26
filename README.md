# SkyCast Weather App

A modern, production-ready weather application built with Next.js 14, TypeScript, and Tailwind CSS. Features real-time weather data from the Open-Meteo API with a beautiful glassmorphism UI and dark/light theme support.

## 🌟 Features

- **Real-time Weather Data**: Current weather conditions and 5-day forecast
- **City Search**: Search for any city worldwide with intelligent autocomplete
- **Geolocation Support**: Automatically detects user location
- **Recent Searches**: Saves last 5 searched cities in localStorage
- **Dark/Light Theme**: Toggle between beautiful themes
- **Responsive Design**: Works perfectly on all devices
- **Glassmorphism UI**: Modern, animated gradient background with glass effects
- **Loading States**: Smooth loading spinners and error handling
- **TypeScript**: Full type safety throughout the application

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: Open-Meteo Free Weather API
- **Icons**: Native emoji weather icons
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
skycast/
├── app/
│   ├── api/
│   │   └── weather/
│   │       └── route.ts          # Backend API route
│   ├── page.tsx                  # Main page component
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── SearchBar.tsx             # City search component
│   ├── WeatherCard.tsx           # Current weather display
│   └── ForecastCard.tsx          # 5-day forecast display
├── lib/
│   └── weather.ts                # Weather utility functions
├── types/
│   └── weather.ts                # TypeScript interfaces
├── public/                       # Static assets
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**:
```bash
cd skycast
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Open your browser** and navigate to:
```
http://localhost:3000
```

## 🌐 API Usage

The app uses the Open-Meteo Free Weather API which requires **no API key**:

- **Geocoding API**: `https://geocoding-api.open-meteo.com/v1/search?name=London`
- **Weather API**: `https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`

## 🚀 Deployment to Vercel

### Prerequisites
- Vercel account (free)
- GitHub account (recommended)

### Steps

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit: SkyCast Weather App"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect it's a Next.js app
   - Click "Deploy"

3. **Environment Variables** (None needed for this app!)
   - The Open-Meteo API is free and requires no API keys

### Automatic Deployments
Vercel will automatically deploy new versions when you push to your main branch.

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

---

**Built with ❤️ using Next.js 14 and Open-Meteo API**
