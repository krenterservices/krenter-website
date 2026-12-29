/**
 * Where this website sends people. The website only gives information; signing
 * in, signing up and everything after that happens in the KRenter app, which
 * also runs in the browser at app.krenter.org.
 *
 * The web app keeps its pages after a "#", so its login page is "/#/login".
 */
export const appLinks = {
  /** The app itself: Home for someone who is signed in */
  webApp: 'https://app.krenter.org/',
  /** The app's "Get Started" screens, where a new visitor creates an account */
  getStarted: 'https://app.krenter.org/#/onboarding',
  login: 'https://app.krenter.org/#/login',

  /** Set to true when both store pages are public: the store buttons then appear on every page. */
  storesPublished: false,
  appStore: 'https://apps.apple.com/app/id6763086779',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.krenter.app',
} as const;
