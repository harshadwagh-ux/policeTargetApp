import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  officerName = '';

  get isAuthenticated(): boolean {
    return this.officerName.length > 0;
  }

  login(officerName: string): void {
    this.officerName = officerName;
  }

  logout(): void {
    this.officerName = '';
  }
}
