import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TermsOfUseComponent } from './terms-of-use.component';

describe('TermsOfUseComponent', () => {
  let component: TermsOfUseComponent;
  let fixture: ComponentFixture<TermsOfUseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermsOfUseComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TermsOfUseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the main terms of use heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Krenter Terms of Use');
  });

  it('should display Krenter logo', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const logo = compiled.querySelector('img.brand-logo');
    expect(logo).toBeTruthy();
  });

  it('should contain the arbitration and dispute resolution section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const arbitrationSection = compiled.querySelector('#section-disputes');
    expect(arbitrationSection).toBeTruthy();
    expect(arbitrationSection?.textContent).toContain('DISPUTE RESOLUTION & BINDING ARBITRATION');
  });

  it('should contain app store additional terms', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const appStoreSection = compiled.querySelector('#section-mobile-terms');
    expect(appStoreSection).toBeTruthy();
    expect(appStoreSection?.textContent).toContain('Apple App Store');
  });

  it('should contain contact information with support email', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const contactSection = compiled.querySelector('#section-contact');
    expect(contactSection).toBeTruthy();
    expect(contactSection?.textContent).toContain('service@krenter.org');
  });

  it('should name the company, explain rent payments', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('ONE FAMILY SERVICES LLC');
    expect(compiled.textContent).not.toContain('Krenter, Inc.');
    expect(compiled.querySelector('#section-payments')?.textContent).toContain('Stripe Connected Account Agreement');
  });

  it('should say that other companies carry out background checks', () => {
    const section = (fixture.nativeElement as HTMLElement).querySelector('#section-screening')!;
    expect(section.textContent).toContain('Krenter does not carry out these checks itself');
    expect(section.textContent).toContain("do not visit anyone's home");
    expect(section.textContent).toContain('unless the renter approves');
    expect(section.textContent).toContain('FCRA');
    expect(section.querySelector('a[href="/background-checks"]')).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent).not.toMatch(/no tenant screening/i);
  });
});
