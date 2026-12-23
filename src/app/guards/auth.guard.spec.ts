import { TestBed } from '@angular/core/testing';
import { CanMatchFn, provideRouter, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { authCanMatchGuard } from './auth.guard';

describe('authCanMatchGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
  });

  it('redirects signed-out users to login', () => {
    const result = TestBed.runInInjectionContext(() =>
      authCanMatchGuard({ path: 'dashboard' }, [], {} as Parameters<CanMatchFn>[2]),
    );

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/login');
  });

  it('allows signed-in users to match the dashboard route', () => {
    TestBed.inject(AuthService).login('Officer 7');
    const result = TestBed.runInInjectionContext(() =>
      authCanMatchGuard({ path: 'dashboard' }, [], {} as Parameters<CanMatchFn>[2]),
    );

    expect(result).toBe(true);
  });
});
