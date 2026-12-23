import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('switches the Optimus theme selector between light and dark', () => {
    const theme = TestBed.inject(ThemeService);
    const document = TestBed.inject(DOCUMENT);
    const initialMode = theme.isDark;

    theme.toggle();
    expect(theme.isDark).toBe(!initialMode);
    expect(document.documentElement.classList.contains('dark')).toBe(!initialMode);
    expect(document.documentElement.style.colorScheme).toBe(initialMode ? 'light' : 'dark');

    theme.toggle();
    expect(theme.isDark).toBe(initialMode);
    expect(document.documentElement.classList.contains('dark')).toBe(initialMode);
  });
});
