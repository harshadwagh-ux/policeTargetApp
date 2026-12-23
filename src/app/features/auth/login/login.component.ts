import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@openng/optimus-ui/button';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { Router } from '@angular/router';
import { AutofocusDirective } from '../../../shared/directives/autofocus.directive';
import { ThemeToggleComponent } from '../../../shared/components/theme-toggle/theme-toggle.component';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ButtonModule, InputTextModule, AutofocusDirective, ThemeToggleComponent],
  styleUrl: './login.component.scss',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  error = '';
  officerId = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  submit(): void {
    if (!this.officerId.trim() || !this.password.trim()) {
      this.error = 'Enter your officer ID and password.';
      return;
    }
    this.error = '';
    this.auth.login(this.officerId.trim());
    this.router.navigateByUrl('/dashboard');
  }
}
