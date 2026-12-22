import { PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { AuthActionResult, AuthActionService } from '../../services/auth-action.service';
import { AuthActionComponent } from './auth-action.component';

describe('AuthActionComponent', () => {
  const ok: AuthActionResult = { success: true, email: 'asha@example.com' };
  let actions: { applyCode: ReturnType<typeof vi.fn>; checkResetCode: ReturnType<typeof vi.fn>; resetPassword: ReturnType<typeof vi.fn> };
  let fixture: ComponentFixture<AuthActionComponent>;

  beforeEach(() => {
    actions = {
      applyCode: vi.fn().mockResolvedValue(ok),
      checkResetCode: vi.fn().mockResolvedValue(ok),
      resetPassword: vi.fn().mockResolvedValue(ok),
    };
  });

  async function open(params: Record<string, string>, platform = 'browser'): Promise<void> {
    TestBed.configureTestingModule({
      imports: [AuthActionComponent],
      providers: [
        provideRouter([]),
        { provide: PLATFORM_ID, useValue: platform },
        { provide: AuthActionService, useValue: actions },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap(params) } } },
      ],
    });
    fixture = TestBed.createComponent(AuthActionComponent);
    fixture.detectChanges();
    await settle();
  }

  async function settle(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();
  }

  const text = () => (fixture.nativeElement as HTMLElement).textContent ?? '';

  async function submit(password: string, confirm: string): Promise<void> {
    fixture.componentInstance.form.setValue({ password, confirm });
    (fixture.nativeElement as HTMLElement).querySelector('form')!.dispatchEvent(new Event('submit'));
    await settle();
  }

  it('verifies the email with the code in the link', async () => {
    await open({ mode: 'verifyEmail', oobCode: 'code-1' });
    expect(actions.applyCode).toHaveBeenCalledExactlyOnceWith('code-1');
    expect(text()).toContain('Email verified');
    expect(text()).toContain('asha@example.com');
    expect(text()).toContain('Go back to the KRenter app');
  });

  it('says a used link may already have worked', async () => {
    actions.applyCode.mockResolvedValue({ success: false, error: 'invalid' });
    await open({ mode: 'verifyEmail', oobCode: 'used' });
    expect(text()).toContain('This link can’t be used');
    expect(text()).toContain('If you already verified your email');
    expect(text()).not.toContain('Try again');
  });

  it('can try again after a connection problem', async () => {
    actions.applyCode.mockResolvedValueOnce({ success: false, error: 'network' });
    await open({ mode: 'verifyEmail', oobCode: 'code-1' });
    expect(text()).toContain('Check your internet connection');
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button')!.click();
    await settle();
    expect(text()).toContain('Email verified');
  });

  it.each([{}, { mode: 'verifyEmail' }, { mode: 'nonsense', oobCode: 'code-1' }])('rejects an incomplete or unknown link %o', async (params) => {
    await open(params as Record<string, string>);
    expect(actions.applyCode).not.toHaveBeenCalled();
    expect(text()).toContain('This link can’t be used');
  });

  it('does nothing while the page is prerendered', async () => {
    await open({ mode: 'verifyEmail', oobCode: 'code-1' }, 'server');
    expect(actions.applyCode).not.toHaveBeenCalled();
    expect(text()).toContain('Checking your link');
  });

  it('resets the password', async () => {
    await open({ mode: 'resetPassword', oobCode: 'code-2' });
    expect(actions.checkResetCode).toHaveBeenCalledWith('code-2');
    expect(text()).toContain('Choose a new password');

    await submit('short', 'short');
    expect(text()).toContain('at least 6 characters');
    await submit('Password1', 'Password2');
    expect(text()).toContain('don’t match');
    expect(actions.resetPassword).not.toHaveBeenCalled();

    await submit('Password1', 'Password1');
    expect(actions.resetPassword).toHaveBeenCalledExactlyOnceWith('code-2', 'Password1');
    expect(text()).toContain('Password changed');
  });

  it('keeps the password form open when saving fails for a fixable reason', async () => {
    actions.resetPassword.mockResolvedValue({ success: false, error: 'network' });
    await open({ mode: 'resetPassword', oobCode: 'code-2' });
    await submit('Password1', 'Password1');
    expect(text()).toContain('Check your internet connection');
    expect((fixture.nativeElement as HTMLElement).querySelector('form')).toBeTruthy();
  });

  it('shows no form for an expired reset link', async () => {
    actions.checkResetCode.mockResolvedValue({ success: false, error: 'expired' });
    await open({ mode: 'resetPassword', oobCode: 'old' });
    expect((fixture.nativeElement as HTMLElement).querySelector('form')).toBeNull();
    expect(text()).toContain('Ask for a new email');
  });

  it('restores a changed email', async () => {
    await open({ mode: 'recoverEmail', oobCode: 'code-3' });
    expect(text()).toContain('Email address restored');
  });
});
