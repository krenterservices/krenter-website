import { vi } from 'vitest';
import { appAuthConfig } from '../config/app-auth.config';
import { AuthActionService } from './auth-action.service';

describe('AuthActionService', () => {
  const service = new AuthActionService();
  const reply = (status: number, body: unknown) => vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

  afterEach(() => vi.unstubAllGlobals());

  it("applies a code in the mobile app's Firebase project", async () => {
    const fetchMock = reply(200, { email: 'a@test.com', emailVerified: true });
    vi.stubGlobal('fetch', fetchMock);
    expect(await service.applyCode('code-1')).toEqual({ success: true, email: 'a@test.com' });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`https://identitytoolkit.googleapis.com/v1/accounts:update?key=${appAuthConfig.apiKey}`);
    expect(JSON.parse(init.body)).toEqual({ oobCode: 'code-1' });
  });

  it('sends the new password with the reset code', async () => {
    const fetchMock = reply(200, { email: 'a@test.com' });
    vi.stubGlobal('fetch', fetchMock);
    await service.resetPassword('code-2', 'Password1');
    expect(fetchMock.mock.calls[0][0]).toContain('accounts:resetPassword');
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ oobCode: 'code-2', newPassword: 'Password1' });
  });

  it.each([
    ['EXPIRED_OOB_CODE', 'expired'],
    ['INVALID_OOB_CODE', 'invalid'],
    ['WEAK_PASSWORD : Password should be at least 6 characters', 'weak-password'],
    ['SOMETHING_NEW', 'unknown'],
  ])('maps %s to %s', async (message, error) => {
    vi.stubGlobal('fetch', reply(400, { error: { message } }));
    expect(await service.applyCode('x')).toEqual({ success: false, error });
  });

  it('reports a connection problem', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    expect(await service.checkResetCode('x')).toEqual({ success: false, error: 'network' });
  });
});
