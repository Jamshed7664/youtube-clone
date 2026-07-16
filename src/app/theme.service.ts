import { Injectable } from '@angular/core';

type Theme = 'light' | 'dark';
const THEME_KEY = 'yt-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private current: Theme = 'dark';

  constructor() {
    const saved = (localStorage.getItem(THEME_KEY) as Theme) || 'dark';
    this.applyTheme(saved);
  }

  get currentTheme(): Theme {
    return this.current;
  }

  toggleTheme() {
    const next: Theme = this.current === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
  }

  setTheme(theme: Theme) {
    this.applyTheme(theme);
  }

  private applyTheme(theme: Theme) {
    this.current = theme;
    const body = document.body;

    body.classList.remove('dark-theme', 'light-theme');
    if (theme === 'dark') {
      body.classList.add('dark-theme');
    } else {
      body.classList.add('light-theme');
    }

    localStorage.setItem(THEME_KEY, theme);
  }
}
