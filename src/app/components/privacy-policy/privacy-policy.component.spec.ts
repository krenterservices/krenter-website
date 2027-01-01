import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { backgroundChecks } from '../../config/background-check-providers';
import { PrivacyPolicyComponent } from './privacy-policy.component';

describe('PrivacyPolicyComponent', () => {
  let component: PrivacyPolicyComponent;
  let fixture: ComponentFixture<PrivacyPolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivacyPolicyComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PrivacyPolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the main privacy policy heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Krenter Privacy Policy');
  });

  it('should display Krenter logo', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const logo = compiled.querySelector('img.brand-logo');
    expect(logo).toBeTruthy();
  });

  it('should contain the account and data deletion section for App Store compliance', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const deletionSection = compiled.querySelector('#section-deletion');
    expect(deletionSection).toBeTruthy();
    expect(deletionSection?.textContent).toContain('ACCOUNT & DATA DELETION PROCEDURES');
  });

  it('should contain contact information with support email', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const contactSection = compiled.querySelector('#section-contact');
    expect(contactSection).toBeTruthy();
    expect(contactSection?.textContent).toContain('service@krenter.org');
  });

  it('should not claim features or services the app does not have', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).not.toContain('Krenter, Inc.');
    expect(text).not.toContain('krenter.app');
    expect(text).not.toMatch(/employment history|crash logs/i);
    expect(text).toContain('Mumbai');
  });

  it('should list every company that carries out background checks', () => {
    const section = (fixture.nativeElement as HTMLElement).querySelector('#section-third-parties')!;
    const lines = Array.from(section.querySelectorAll('li'), li => li.textContent ?? '');
    for (const check of backgroundChecks.filter(c => c.byCompany)) {
      const line = lines.find(text => text.includes(check.provider) && text.includes(check.check));
      expect(line).toContain(check.receives);
      expect(line?.includes('not available yet')).toBe(!check.available);
    }
    expect(section.textContent).toContain('only when the renter approved');
  });
});
