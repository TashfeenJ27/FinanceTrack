# FinanceTrack

FinanceTrack is a local-first personal finance dashboard built with React, TypeScript, Tailwind CSS, Recharts, and Zustand. Its banking-inspired design pairs a warm-white canvas and white cards with violet accents, pastel charts, and responsive horizontal navigation.

## Live demo

[FinanceTrack on GitHub Pages](https://tashfeenj27.github.io/FinanceTrack/) — deployment pending verification.

In the repository’s **Settings → Pages**, select **GitHub Actions** as the publishing source. The workflow builds and deploys on pushes to `main` and can also be run from the **Actions** tab.

## Application Preview

### Dashboard

![FinanceTrack dashboard in light mode](screenshot.png)

### Dark mode

![FinanceTrack dashboard in dark mode](dark-mode.png)

### Transactions

![FinanceTrack transactions page](transactions.png)

## Features

- Review your all-time balance, current-month income and expenses, cash flow across recent recorded months, and spending by category.
- Set recurring monthly limits for expense categories. Actual spending for the current calendar month drives progress and over-budget warnings.
- Track your monthly savings rate as `(income - expenses) / income`. The rate is unavailable in months with no income.
- Load six months of labeled synthetic transactions after confirming. The loader appends missing demo entries and preserves existing transactions. When no limits exist, it also adds sample budgets.
- Choose CAD or USD as a saved display preference. Switching the display currency keeps numeric amounts the same.
- Start in light mode on your first visit to the redesigned dashboard. Subsequent theme choices are saved.
- Add, edit, delete, search, and filter transactions. Export the filtered list as a CSV with raw numeric amounts. Transactions, budgets, and preferences are stored in the current browser.

## Run locally

Use Node.js 20.19+, 22.12+, or a newer supported release and npm.

```sh
git clone https://github.com/TashfeenJ27/FinanceTrack.git
cd FinanceTrack
npm ci
npm run dev
```

Open the local URL printed by Vite. Select **Load demo data** on the overview to explore with sample records.

```sh
npm run lint
npm run build
npm run preview
npm audit
```

## Portfolio contributions

FinanceTrack extends Serkan Bayraktar's original Expense Tracker. Portfolio contributions include the FinanceTrack branding and violet-and-white dashboard, a prominent balance card, horizontal navigation, responsive chart layouts, and saved dark mode. This project also adds recurring category budgets, a monthly savings indicator, synthetic demo records, and persistent CAD/USD display settings. It updates dependencies in response to the npm audit and fixes transaction-list refresh after edits.

## Verification

- The final production build passed with Vite 8.4.1. Vite reported a size warning for the 774 kB minified JavaScript chunk.
- ESLint passed on a clean install during feature verification.
- A Chrome smoke test passed during feature verification for transaction creation, editing, deletion, filtered CSV export, demo loading, budgets, savings rate, preference persistence, and mobile navigation.
- The dependency audit reported zero vulnerabilities after updates, down from 27.

## Attribution and licence

Original Expense Tracker by [Serkan Bayraktar](https://serkanbayraktar.com/). See the [original project](https://github.com/Serkanbyx/expense-tracker) and the [MIT licence](LICENSE).
