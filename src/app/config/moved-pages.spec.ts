import { routes } from '../app.routes';
import { movedPageUrl } from './moved-pages';

describe('movedPageUrl', () => {
  it.each(['/login', '/login/', '/Login', '/dashboard', '/my-properties', '/my-rentals', '/my-profile', '/add-property', '/edit-property/456'])(
    'sends %s to the login page of the web app',
    path => expect(movedPageUrl(path)).toBe('https://app.krenter.org/#/login')
  );

  it.each(['/register', '/onboard-owner', '/property-owner-onboarding', '/onboard-property'])(
    'sends %s to the web app to sign up',
    path => expect(movedPageUrl(path)).toBe('https://app.krenter.org/#/onboarding')
  );

  it.each(['/properties', '/property/123'])('sends the old property search %s to the home page', path =>
    expect(movedPageUrl(path)).toBe('/')
  );

  it.each(['/', '/support', '/auth/action', '/admin/login', '/properties-guide', '/loginhelp', '/krenter-logo.png'])(
    'leaves %s alone',
    path => expect(movedPageUrl(path)).toBeNull()
  );

  it('never hides a page the website still has', () => {
    const pages = routes.map(route => `/${route.path}`).filter(path => path !== '/**');
    expect(pages.filter(path => movedPageUrl(path) !== null)).toEqual([]);
  });
});
