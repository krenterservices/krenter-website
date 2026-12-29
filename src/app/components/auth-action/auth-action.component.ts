import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { appLinks } from '../../config/app-links';
import { AuthActionError, AuthActionResult, AuthActionService } from '../../services/auth-action.service';
import { SeoService } from '../../services/seo.service';

type View = 'working' | 'reset-form' | 'success' | 'error';

/**
 * Where the links in the mobile app's account emails lead (Firebase Auth's
 * "action URL"): /auth/action?mode=verifyEmail&oobCode=...
 *
 * Firebase has one action URL for all its emails, so every mode is handled
 * here, not only email verification.
 */
@Component({
  selector: 'app-auth-action',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './auth-action.component.html',
})
export class AuthActionComponent implements OnInit {
  readonly appLinks = appLinks;
  private readonly route = inject(ActivatedRoute);
  private readonly actions = inject(AuthActionService);
  private readonly seo = inject(SeoService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private mode = '';
  private oobCode = '';

  readonly view = signal<View>('working');
  readonly title = signal('Checking your link…');
  readonly message = signal('This only takes a moment.');
  readonly email = signal('');
  readonly canRetry = signal(false);
  readonly saving = signal(false);
  readonly formError = signal('');

  readonly form = new FormGroup({
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
    confirm: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  ngOnInit(): void {
    this.seo.setSeoData({
      title: 'Your KRenter account | Krenter',
      description: 'Verify your email address or reset your KRenter password.',
      robots: 'noindex, nofollow',
    });
    // The page is prerendered at build time, without a link to check
    if (!this.isBrowser) return;
    const params = this.route.snapshot.queryParamMap;
    this.mode = params.get('mode') ?? '';
    this.oobCode = params.get('oobCode') ?? '';
    void this.run();
  }

  async run(): Promise<void> {
    if (!this.oobCode) return this.fail('invalid');
    this.view.set('working');
    this.title.set('Checking your link…');
    this.message.set('This only takes a moment.');

    switch (this.mode) {
      case 'verifyEmail':
        return this.apply('Email verified', 'Your email address is confirmed. Go back to the KRenter app to continue.');
      case 'verifyAndChangeEmail':
        return this.apply('Email address changed', 'Your new email address is confirmed. Use it the next time you sign in to the KRenter app.');
      case 'recoverEmail':
        return this.apply(
          'Email address restored',
          'Your previous sign-in email is back. If you didn’t ask to change it, reset your password from the KRenter app’s sign-in screen.',
        );
      case 'revertSecondFactorAddition':
        return this.apply('2-step verification removed', 'If you didn’t add it, reset your password from the KRenter app’s sign-in screen.');
      case 'resetPassword': {
        const result = await this.actions.checkResetCode(this.oobCode);
        if (!result.success) return this.fail(result.error);
        this.email.set(result.email ?? '');
        this.title.set('Choose a new password');
        this.view.set('reset-form');
        return;
      }
      default:
        return this.fail('invalid');
    }
  }

  async savePassword(): Promise<void> {
    if (this.saving()) return;
    this.formError.set('');
    const { password, confirm } = this.form.getRawValue();
    if (this.form.controls.password.invalid) return this.formError.set('Enter a password of at least 6 characters.');
    if (password !== confirm) return this.formError.set('The passwords don’t match.');

    this.saving.set(true);
    const result = await this.actions.resetPassword(this.oobCode, password);
    this.saving.set(false);
    if (result.success) {
      this.form.reset();
      return this.succeed(result, 'Password changed', 'Go back to the KRenter app and sign in with your new password.');
    }
    // Problems the user can fix here keep the form open
    if (result.error === 'weak-password') return this.formError.set('Choose a stronger password.');
    if (result.error === 'network' || result.error === 'unknown' || result.error === 'too-many-attempts') {
      return this.formError.set(this.describe(result.error));
    }
    this.fail(result.error);
  }

  private async apply(title: string, message: string): Promise<void> {
    const result = await this.actions.applyCode(this.oobCode);
    if (result.success) this.succeed(result, title, message);
    else this.fail(result.error);
  }

  private succeed(result: AuthActionResult & { success: true }, title: string, message: string): void {
    if (result.email) this.email.set(result.email);
    this.title.set(title);
    this.message.set(message);
    this.view.set('success');
  }

  private fail(error: AuthActionError): void {
    const badLink = error === 'expired' || error === 'invalid';
    this.title.set(badLink ? 'This link can’t be used' : 'Something went wrong');
    this.message.set(this.describe(error));
    this.canRetry.set(error === 'network' || error === 'unknown' || error === 'too-many-attempts');
    this.view.set('error');
  }

  private describe(error: AuthActionError): string {
    switch (error) {
      case 'expired':
      case 'invalid':
        // Also what a second tap on a working link gives
        return this.mode === 'verifyEmail'
          ? 'It has expired or was already used. If you already verified your email, just go back to the KRenter app. Otherwise, send a new email from the app.'
          : 'It has expired, was already used or is incomplete. Ask for a new email from the KRenter app.';
      case 'disabled':
        return 'This account has been disabled. Contact KRenter support for help.';
      case 'not-found':
        return 'This account no longer exists.';
      case 'too-many-attempts':
        return 'Too many attempts. Wait a few minutes and try again.';
      case 'network':
        return 'We couldn’t reach the server. Check your internet connection and try again.';
      default:
        return 'Please try again. If it keeps happening, contact KRenter support.';
    }
  }
}
