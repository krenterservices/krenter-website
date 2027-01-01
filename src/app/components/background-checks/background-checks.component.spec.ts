import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { backgroundChecks } from '../../config/background-check-providers';
import { BackgroundChecksComponent } from './background-checks.component';

describe('BackgroundChecksComponent', () => {
  function render(): HTMLElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(BackgroundChecksComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('says first that other companies carry out the checks', () => {
    const header = render().querySelector('header')?.textContent;
    expect(header).toContain('KRenter does not carry out background checks itself. Other companies do.');
    expect(header).toContain('one exception: the Aadhaar card check');
  });

  it('says that nobody visits or inspects documents', () => {
    const text = render().querySelector('#what-we-never-do')?.textContent;
    expect(text).toContain("Visit anyone's home, workplace or address");
    expect(text).toContain('inspect or approve ID documents');
  });

  it('lists every check with who does it, what they get and whether it can be ordered', () => {
    const rows = Array.from(render().querySelectorAll('#companies li'), row => row.textContent ?? '');
    expect(rows).toHaveLength(backgroundChecks.length);
    backgroundChecks.forEach((check, i) => {
      for (const text of [check.check, check.country, check.provider, check.receives]) expect(rows[i]).toContain(text);
      expect(rows[i].includes('Not available yet')).toBe(!check.available);
    });
  });

  it('explains the one check done by our own software', () => {
    expect(backgroundChecks.filter(check => !check.byCompany).map(check => check.check)).toEqual(['Aadhaar card']);
    expect(render().querySelector('#aadhaar')?.textContent).toContain("only check done by KRenter's own software");
  });

  // The phone apps may link to this page, and may not send people elsewhere to buy
  it('has no prices and no links into the app', () => {
    const page = render();
    expect(page.textContent).not.toMatch(/[₹$]\s?\d/);
    expect(page.querySelector('a[href*="app.krenter.org"]')).toBeNull();
  });

  it('has an address, also without the "s"', () => {
    expect(routes.some(route => route.path === 'background-checks' && route.loadComponent)).toBe(true);
    expect(routes.find(route => route.path === 'background-check')?.redirectTo).toBe('background-checks');
  });
});
