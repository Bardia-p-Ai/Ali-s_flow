# myLife (AliFlow OS)

A lightweight, fast personal web application (PWA) for managing daily habits, goals, challenges, and Teaching Assistant (TA) workflows — built with **vibe coding** inside **Antigravity**.

## ✨ Features
- **Lock Screen:** Simple passkey protection on startup with quick-lock support.
- **Promises:** Top-bar commitment tracker with due dates and automatic feedback modals.
- **Habits & Routine (`tab-habits`):**
  - Live 30-day progress charts and top-5 habits overview.
  - 30-day Jalali (Persian) calendar matrix with customizable monthly targets.
  - Active challenges tracker and weekly progress cards (Weeks 1–5).
- **TA Management (`tab-ta`):**
  - 30-day TA task matrix (student support, SpotPlayer licenses, reports, code reviews, tickets).
  - Online & in-person class attendance tracker.
- **Teaching (`tab-teaching`):** Preparation tracker for course demos and market skills.

## 🛠️ Tech Stack
- **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript
- **Typography:** Vazirmatn (Persian UI)
- **Storage:** Browser `localStorage` (`aliflow_tracker_v2`)
- **Built with:** Vibe Coding in Antigravity

## 📁 Project Structure
```text
AliFlow/
├── index.html          # Main application & Lock Screen
├── manifest.json       # PWA manifest
└── assets/
    ├── tracker.js      # Core application logic
    └── vendor/         # Local Tailwind & Vazirmatn font assets
```

## 🚀 Deployment
Static site ready to deploy on **GitHub Pages**, **Vercel**, **Cloudflare Pages**, or **Netlify** — no build step required. 
