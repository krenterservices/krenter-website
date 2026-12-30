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

  /**
   * Test version for Android, offered on /download until the app is public. A
   * Google Play internal app sharing link: it stops working 60 days after its
   * build was uploaded, so replace it with each new one.
   */
  androidTest:
    'https://play.google.com/apps/test/RQIzxTyz6jo/ahAO29uNR9JTgXDp8LpklrTfDh1wHuCXhHjwOQq5UQ2U95VGvyJf2jimlRpK73mw8DgnQboWiXj5umGv2uV5B7uueX',
  /** TestFlight public link; while empty, /download sends iPhone users to the browser */
  iosTest: '',
} as const;
