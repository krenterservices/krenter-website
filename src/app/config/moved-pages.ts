import { appLinks } from './app-links';

/** Pages this website used to have, and where their old links and bookmarks go now. */
const toLogin = ['/login', '/dashboard', '/my-properties', '/my-rentals', '/my-profile', '/add-property', '/edit-property'];
const toSignUp = ['/register', '/onboard-owner', '/property-owner-onboarding', '/onboard-property'];
// Property search is not offered for now
const toHome = ['/properties', '/property'];

/** The new address of a page that has moved, or null when `path` is not one of them. */
export function movedPageUrl(path: string): string | null {
  const page = path.toLowerCase();
  const matches = (moved: string) => page === moved || page.startsWith(`${moved}/`);

  if (toLogin.some(matches)) return appLinks.login;
  if (toSignUp.some(matches)) return appLinks.getStarted;
  if (toHome.some(matches)) return '/';
  return null;
}
