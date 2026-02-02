# 🌊 Fluxion

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://www.prisma.io/)

Fluxion is a world-class fintech platform that tokenizes human progress. It enables individuals to issue personal "Development Bonds" and investors to back high-potential talent through a verified verification web.

![Fluxion Banner](https://raw.githubusercontent.com/supriya-cybertech/fluxion-blueprint/main/fluxion_banner.png)

## ✨ Core Features

- **Personal Development Bonds**: Issue and trade bonds backed by personal growth and achievements.
- **Verification Web**: Multi-layered validation system (Health, Knowledge, Social, Legacy) to ensure achievement transparency.
- **Modern Fintech UI**: A high-fidelity, responsive interface built with Stripe-level aesthetics and performance.
- **Real-time Connectivity**: Live backend status integration ensuring a "Mainnet" feel during development.
- **Bi-modal Support**: Sophisticated Dark and Light modes with persistent user preferences.

## 🏗️ Architecture

Fluxion follows a modern monorepo-style architecture with a clear separation between frontend logic and backend services.

```mermaid
graph TD
    User((User)) -->|Interacts| Frontend[React + Vite Frontend]
    
    subgraph "Frontend Layer"
        Frontend -->|Hooks| ThemeHook[useTheme]
        Frontend -->|Components| UI[Modern Fintech UI]
        Frontend -->|State| APIStatus[API Status Tracker]
    end
    
    Frontend -->|HTTP Requests| Proxy[Vite Proxy /api]
    
    subgraph "Backend Layer"
        Proxy -->|Routes| Express[Express.js Server]
        Express -->|Validation| Middleware[JWT/Auth Middleware]
        Express -->|Data Access| Prisma[Prisma ORM]
    end
    
    Prisma -->|Query| DB[(PostgreSQL DB)]
```

## 🛠️ Project Structure

```text
Fluxion/
├── client/                # React + Vite Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks (useTheme)
│   │   └── App.tsx        # Main application logic & layout
│   └── vite.config.ts     # Proxy & Build configurations
├── server/                # Express + TypeScript Backend
│   ├── src/
│   │   └── index.ts       # Server entry point & API routes
│   └── prisma/            # Database schema & migrations
└── .gitignore             # Root-level git exclusions
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Git

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/supriya-cybertech/fluxion-blueprint.git
   cd fluxion-blueprint
   ```

2. **Setup the Backend:**
   ```bash
   cd server
   npm install
   # Configure your .env file with DATABASE_URL
   npm run dev
   ```

3. **Setup the Frontend:**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

## 🔑 Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/fluxion"
JWT_SECRET="your_secret_key"
```

## 🎨 Design Philosophy

Fluxion is built with a "Luxury Fintech" aesthetic, prioritizing:
- **Clarity**: High-contrast typography and generous whitespace.
- **Speed**: Snappy Framer Motion transitions (no "floaty" interactions).
- **Professionalism**: Obsidian, Silver, and Emerald color palette.

---
Built for the ambitious few. © 2026 Fluxion Platform.
