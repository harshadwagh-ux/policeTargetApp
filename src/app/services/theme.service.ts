import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  isDark = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;

  constructor() {
    this.applyTheme();
  }

  toggle(): void {
    this.isDark = !this.isDark;
    this.applyTheme();
  }

  private applyTheme(): void {
    const mode = this.isDark ? 'dark' : 'light';
    this.document.documentElement.classList.toggle('dark', this.isDark);
    this.document.documentElement.style.colorScheme = mode;
  }
}
