# Personal Productivity Dashboard

A modern, responsive productivity dashboard built with **React** and **Vite** — featuring a calculator, mortgage/EMI calculator, todo list, and a live greeting module, all wrapped in a polished dark-sidebar / light-content UI with full dark mode support.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Overview

This project started as a small collection of utility components and was rebuilt into a cohesive, production-style single-page application. It demonstrates component architecture, custom hooks, client-side persistence, animated UI, data visualization, and responsive design — all without a backend.

---

## 🚀 Features

### Dashboard
- Time-aware greeting (Good Morning / Afternoon / Evening)
- Welcome card with current date
- Live statistics (total tasks, completed tasks, high-priority pending, saved calculations)
- Quick-access cards linking to every module

### Greeting Module
- Live clock (updates every second)
- Formatted current date
- Animated profile card

### Calculator
- Add, Subtract, Multiply, Divide, Clear All
- Full keyboard support (`+`, `-`, `*`, `/`, `Esc`)
- Color-coded operation buttons
- Calculation history persisted in `localStorage`

### Mortgage / EMI Calculator
- Monthly EMI, total interest, and total payment calculation
- Interactive **pie chart** (via Recharts) showing principal vs. interest
- History of previous calculations saved in `localStorage`

### Todo List
- Add, edit, delete, and mark tasks complete
- Priority levels (High / Medium / Low) with color badges
- Due dates
- Search and filter (All / Completed / Pending)
- Task counters and empty-state UI
- Persisted in `localStorage`
- Toast notifications via `react-toastify`

### Global
- Collapsible dark sidebar with active-route highlighting
- Responsive navbar with date, dark-mode toggle, and notifications
- **Dark mode** with `localStorage` persistence and smooth transitions
- Smooth page and component animations via **Framer Motion**
- Fully responsive: desktop, laptop, tablet, and mobile

---

## 🖼️ Screenshots

> _Add screenshots of the Dashboard, Calculator, Mortgage Calculator, and Todo List here._

| Dashboard | Todo List |
|---|---|
| `screenshots/dashboard.png` | `screenshots/todo.png` |

| Calculator | Mortgage Calculator |
|---|---|
| `screenshots/calculator.png` | `screenshots/mortgage.png` |

---

## 🛠️ Technologies Used

- **React 18** — UI library
- **Vite 5** — build tool & dev server
- **React Router v6** — client-side routing
- **Framer Motion** — animations and transitions
- **Recharts** — data visualization (pie chart)
- **React Icons** — icon set
- **React Toastify** — toast notifications
- **React CountUp** — animated statistics
- **date-fns** — date utilities

---

## 📦 Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/personal-productivity-dashboard.git
cd personal-productivity-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other scripts

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

---

## 📁 Folder Structure

```
src/
├── components/        # Reusable UI components
│   ├── Sidebar.jsx / .css
│   ├── Navbar.jsx / .css
│   ├── Layout.jsx / .css
│   ├── DashboardCard.jsx / .css
│   ├── StatCard.jsx / .css
│   ├── PageHeader.jsx / .css
│   └── Footer.jsx / .css
├── pages/
│   └── Dashboard.jsx / .css
├── modules/            # Feature modules
│   ├── Greeting/
│   ├── Calculator/
│   ├── Mortgage/
│   └── Todo/
├── hooks/              # Custom hooks
│   ├── useLocalStorage.js
│   └── useClock.js
├── context/
│   └── ThemeContext.jsx
├── styles/
│   ├── variables.css   # CSS custom properties & theme tokens
│   └── global.css
├── App.jsx
└── main.jsx
```

---

## 🌐 Deployment

This project is pre-configured for static hosting and works out of the box with:

### Vercel
1. Push the repo to GitHub.
2. Import the project on [vercel.com](https://vercel.com/new).
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.

### Netlify
1. Push the repo to GitHub.
2. Import on [netlify.com](https://app.netlify.com/).
3. Build command: `npm run build`. Publish directory: `dist`.

### GitHub Pages
1. `npm run build`
2. Deploy the `dist/` folder using a tool like `gh-pages`:
   ```bash
   npm install -D gh-pages
   npx gh-pages -d dist
   ```
3. Enable GitHub Pages for the `gh-pages` branch in repository settings.

---

## 🔮 Future Enhancements

- Add user authentication and cloud-synced data
- Add a calendar/scheduler module
- Export todo lists and calculation history as PDF/CSV
- Add unit and component tests (Vitest + React Testing Library)
- Add multi-currency support to the Mortgage Calculator
- Add drag-and-drop task reordering

---

## 👤 Author

**Developed by Yatin Thakkar**

---

## 📄 License

This project is licensed under the MIT License.
