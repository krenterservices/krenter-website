import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should display brand logo and company name', () => {
    expect(element.querySelector('.brand-logo')?.getAttribute('src')).toBe('/krenter-logo.png');
    expect(element.querySelector('.brand-name')?.textContent).toContain('Krenter');
  });

  it('should toggle and close mobile hamburger menu', () => {
    const menu = element.querySelector('#krenterNavbarNav')!;
    element.querySelector<HTMLButtonElement>('.navbar-toggler')!.click();
    fixture.detectChanges();
    expect(menu.classList).toContain('show');
    component.closeMenu();
    fixture.detectChanges();
    expect(menu.classList).not.toContain('show');
  });

  it('sends people to the web app to sign in and sign up', () => {
    const links = Array.from(element.querySelectorAll('a'));
    const href = (text: string) => links.find(a => a.textContent?.trim() === text)?.getAttribute('href');
    expect(href('Sign In')).toBe('https://app.krenter.org/#/login');
    expect(href('Get Started')).toBe('https://app.krenter.org/#/onboarding');
  });

  it('has no property search or signed-in pages', () => {
    const paths = Array.from(element.querySelectorAll('.nav-link'), a => a.getAttribute('href'));
    expect(paths).toEqual(['/', '/support', '/privacy-policy', '/terms']);
  });
});
