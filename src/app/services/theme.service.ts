import { effect, Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly theme = signal<ThemeMode>(this.getInitialTheme());

  constructor() {
    effect(() => {
      const currentTheme = this.theme();
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('escolha-seu-caminho-theme', currentTheme);
    });
  }

  toggleTheme(): void{
    this.theme.update((current) => (current === 'light' ? 'dark' : 'light'));
  }

  private getInitialTheme(): ThemeMode {
    const saved = localStorage.getItem('escolha-seu-caminho-theme');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  }

}
