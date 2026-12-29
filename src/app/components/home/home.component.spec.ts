import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';
import { SeoService } from '../../services/seo.service';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let seoService: SeoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([]), SeoService],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    seoService = TestBed.inject(SeoService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render main SEO heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'All-in-One Property Management & Rental Solutions'
    );
  });

  it('should render solutions for landlords and tenants', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Property Owners & Managers');
    expect(compiled.textContent).toContain('Renters & Residents');
  });

  it('should render core features including rent payments and service requests', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Smooth Rent Payments');
    expect(compiled.textContent).toContain('Service Requests');
  });

  it('should render FAQ section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('#home-faqs details').length).toBe(component.faqs.length);
  });

  it('sends visitors to the web app', () => {
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'));
    const href = (text: string) => links.find(a => a.textContent?.trim() === text)?.getAttribute('href');
    expect(href('Sign In')).toBe('https://app.krenter.org/#/login');
    expect(href('Get Started Free')).toBe('https://app.krenter.org/#/onboarding');
  });

  it('does not offer a property search', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).not.toMatch(/browse (properties|local)|explore|listings|next home/i);
    expect(compiled.querySelector('a[href^="/propert"]')).toBeNull();
    expect(document.querySelector('#krenter-seo-schema')?.textContent).not.toContain('SearchAction');
  });
});
