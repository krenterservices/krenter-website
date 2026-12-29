import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, RouterStateSnapshot, UrlTree } from '@angular/router';
import { firstValueFrom, Observable, of } from 'rxjs';
import { AuthService, isUserAdmin, KrenterUser } from '../services/auth.service';
import { AdminGuard } from './admin.guard';

describe('AdminGuard', () => {
  function open(user: Partial<KrenterUser> | null): Promise<boolean | UrlTree> {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { authReady: of(true), currentUser: of(user), isAdmin: isUserAdmin } },
      ],
    });
    const result = TestBed.runInInjectionContext(() =>
      AdminGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)
    );
    return firstValueFrom(result as Observable<boolean | UrlTree>);
  }

  it('lets an administrator in', async () => {
    expect(await open({ role: 'admin', email: 'a@example.com' })).toBe(true);
  });

  it.each([null, { role: 'owner', email: 'o@example.com' }])('sends %o to the administrator sign-in', async user => {
    expect(String(await open(user))).toBe('/admin/login');
  });
});
