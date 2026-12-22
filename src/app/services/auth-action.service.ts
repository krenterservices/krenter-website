import { Injectable } from '@angular/core';
import { appAuthConfig } from '../config/app-auth.config';

export type AuthActionError =
  | 'expired'
  | 'invalid'
  | 'disabled'
  | 'not-found'
  | 'weak-password'
  | 'too-many-attempts'
  | 'network'
  | 'unknown';

export type AuthActionResult = { success: true; email?: string } | { success: false; error: AuthActionError };

const ERRORS: Record<string, AuthActionError> = {
  EXPIRED_OOB_CODE: 'expired',
  INVALID_OOB_CODE: 'invalid',
  MISSING_OOB_CODE: 'invalid',
  USER_DISABLED: 'disabled',
  USER_NOT_FOUND: 'not-found',
  EMAIL_NOT_FOUND: 'not-found',
  WEAK_PASSWORD: 'weak-password',
  PASSWORD_DOES_NOT_MEET_REQUIREMENTS: 'weak-password',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'too-many-attempts',
};

/**
 * Completes the links in the mobile app's account emails, using the one-time
 * code in the link. Calls Firebase's Auth REST API because the codes belong
 * to the app's project, not to the one @angular/fire is set up with here.
 *
 * If App Check is ever enforced for Authentication in the app's project,
 * these calls need an App Check token.
 */
@Injectable({ providedIn: 'root' })
export class AuthActionService {
  /** Applies a verify-email, change-email or recover-email code. */
  applyCode(oobCode: string): Promise<AuthActionResult> {
    return this.post('update', { oobCode });
  }

  /** Checks a password reset code without using it up; returns whose it is. */
  checkResetCode(oobCode: string): Promise<AuthActionResult> {
    return this.post('resetPassword', { oobCode });
  }

  resetPassword(oobCode: string, newPassword: string): Promise<AuthActionResult> {
    return this.post('resetPassword', { oobCode, newPassword });
  }

  private async post(method: 'update' | 'resetPassword', body: Record<string, string>): Promise<AuthActionResult> {
    try {
      const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${method}?key=${appAuthConfig.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (response.ok) return { success: true, email: data.email };
      // e.g. "WEAK_PASSWORD : Password should be at least 6 characters"
      const code = String(data?.error?.message ?? '').split(/[\s:]/)[0];
      return { success: false, error: ERRORS[code] ?? 'unknown' };
    } catch {
      return { success: false, error: 'network' };
    }
  }
}
