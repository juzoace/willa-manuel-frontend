# Mini Wallet Dashboard

A modern, responsive React-based personal finance dashboard that allows users to view account balances, browse transactions, filter/search history, and transfer money between accounts.

Built with **React + TypeScript + Vite + Tailwind CSS + Zustand**, this project demonstrates clean state management, optimistic UI updates, accessibility, and beautiful UI design.

## Features

- **Dashboard Overview**
  - Displays multiple account balances with elegant cards
  - Transaction history with running balance calculation
  - Responsive table on desktop → card stack on mobile

- **Advanced Filtering & Search**
  - Filter by category, date range, and merchant name
  - Real-time updates with clear visual feedback
  - "Clear all filters" button

- **Move Money (Transfer)**
  - Transfer funds between accounts
  - Optimistic updates with rollback on failure
  - Real-time validation (amount format, sufficient balance, prevent same-account transfer)
  - Loading states, success/error feedback
  - Beautiful form with glassmorphism design

- **Technical Highlights**
  - State management with **Zustand** (lightweight & simple)
  - Data persistence across refreshes using **localStorage**
  - Mock data loaded from local JSON files
  - Fully responsive (360px mobile → desktop)
  - Accessible (ARIA labels, semantic HTML, keyboard navigation)
  - Modern UI with Tailwind CSS, gradients, glass effects, and smooth animations

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** – Fast development server and build tool
- **Tailwind CSS** – Utility-first styling
- **Zustand** – Lightweight state management
- **React Router DOM** – Client-side routing
- **date-fns** – Date formatting
- **Lucide React** – Beautiful icons (optional)

## Project Structure
src/
├── components/
│   ├── Dashboard.tsx     # Main dashboard with transactions & filters
│   └── Transfer.tsx      # Transfer money form
├── data/
│   ├── accounts.json
│   └── transactions.json # Mock initial data
├── store.ts              # Zustand store with localStorage persistence
├── types.ts              # Shared TypeScript interfaces
├── App.tsx
└── main.tsx


## Setup & Running

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
3. Start the development server:
   ```bash
   npm run dev