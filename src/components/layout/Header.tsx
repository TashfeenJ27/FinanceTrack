import { useEffect, useState } from 'react';
import { BarChart3, Home, Moon, Receipt, Sun } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Button from '../ui/Button';
import { usePreferenceStore } from '../../stores/preferenceStore';

const themeKey = 'expense-tracker-theme';
const redesignKey = 'financetrack-violet-theme-initialized';

export default function Header() {
  const [isDark, setIsDark] = useState(() =>
    localStorage.getItem(redesignKey) === 'true' && localStorage.getItem(themeKey) === 'dark'
  );
  const { currency, setCurrency } = usePreferenceStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(themeKey, isDark ? 'dark' : 'light');
    localStorage.setItem(redesignKey, 'true');
  }, [isDark]);

  return (
    <header className="app-header sticky top-0 z-40">
      <div className="page-shell header-inner">
        <Link to="/" className="brand-link">
          <span className="brand-mark"><BarChart3 size={21} aria-hidden="true" /></span>
          FinanceTrack
        </Link>
        <nav aria-label="Main navigation" className="top-nav">
          <NavLink to="/" end className="nav-link"><Home size={16} aria-hidden="true" /> Overview</NavLink>
          <NavLink to="/transactions" className="nav-link"><Receipt size={16} aria-hidden="true" /> Transactions</NavLink>
        </nav>
        <div className="header-controls">
          <select className="currency-select" value={currency} aria-label="Display currency" title="Display label only. Amounts stay the same."
            onChange={(event) => setCurrency(event.target.value === 'CAD' ? 'CAD' : 'USD')}>
            <option value="CAD">CAD</option>
            <option value="USD">USD</option>
          </select>
          <Button variant="ghost" size="sm" className="size-9 !p-0" onClick={() => setIsDark(!isDark)} aria-label={isDark ? 'Use light theme' : 'Use dark theme'}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </div>
      </div>
    </header>
  );
}
