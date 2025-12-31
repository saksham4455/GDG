# SENTINEL - Early Warning System for Mental Health

## Overview

SENTINEL is an AI-powered early warning system designed to detect emotional drift before it becomes a crisis. This application provides non-judgmental monitoring of emotional well-being through text and voice analysis, offering early indicators to support mental health with real-time, interactive visualizations.

## Features

- **Early Detection**: Identifies subtle patterns in communication and behavior
- **Interactive Insights**: Dynamic line graphs with animated visualizations and hover tooltips
- **Privacy-First**: End-to-end encrypted data with user ownership
- **Multi-Modal Analysis**: Text and voice pattern recognition
- **Real-Time Mood Tracking**: Visual 7-day mood calendar with instant updates
- **Risk Assessment**: Four-tier monitoring system (Green, Yellow, Orange, Red)
- **Progress Tracking**: Animated streak counters and weekly goal visualization
- **Intervention Support**: Contextual resources based on risk level
- **Data Control**: Full user control over data export and deletion
- **Responsive Design**: Smooth animations and transitions throughout

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v7
- **Backend**: Supabase (planned integration)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm build

# Preview production build
npm run preview
```

### Environment Configuration

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route pages
├── App.tsx         # Main app with routing
├── main.tsx        # Entry point
└── index.css       # Global styles
```

## Key Pages

- **Landing**: Introduction and feature overview
- **Consent**: Privacy and data usage consent flow
- **Auth**: Authentication (login/signup)
- **Dashboard**: Personal well-being overview with trends
- **Check-In**: Daily text/voice entry
- **Intervention**: Risk-appropriate support resources
- **Profile**: Data management and privacy controls

## Important Disclaimers

⚠️ **Not a Medical Device**: SENTINEL provides early indicators only and is NOT a substitute for professional medical diagnosis or treatment.

⚠️ **Crisis Support**: If experiencing crisis, contact:
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HELLO to 741741
- Emergency Services: 911

## Development

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

## Ethics & Privacy

- User data ownership and control
- Transparent data usage
- No third-party data sharing
- Right to delete all data
- Informed consent required

## License

MIT License - See LICENSE file for details

## Contributing

Contributions welcome! Please read CONTRIBUTING.md for guidelines.

## Support

For questions or issues, please open a GitHub issue.

---

**Built with ethics, transparency, and human dignity at the core.**
