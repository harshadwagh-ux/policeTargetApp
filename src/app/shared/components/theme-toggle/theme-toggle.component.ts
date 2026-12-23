import { Component } from '@angular/core';
import { ButtonModule } from '@openng/optimus-ui/button';
import { ThemeService } from '../../../services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [ButtonModule],
  template: `
    <p-button
      [label]="theme.isDark ? 'Light' : 'Dark'"
      [text]="true"
      [rounded]="true"
      [ariaLabel]="theme.isDark ? 'Switch to light theme' : 'Switch to dark theme'"
      (onClick)="theme.toggle()"
    />
  `,
})
export class ThemeToggleComponent {
  constructor(public theme: ThemeService) {}
}
