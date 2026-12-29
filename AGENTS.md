# Krenter Website - AI Agent Guide

This is the information website for KRenter at `https://krenter.org` (Angular 22, SSR): what the app does, support, privacy policy, terms, account deletion, and the page behind the app's account emails. Owners and renters don't sign in here: login, sign-up and everything after it are in the KRenter app, which runs in the browser at `https://app.krenter.org`. There is no property search.

## Architecture Overview

**Core Stack:**
- **Frontend**: Angular 22 (standalone components)
- **Backend**: Firebase project `krenterkapp`, only for the deletion form and the administrator page
- **SSR**: Angular Server-Side Rendering enabled
- **Deployment**: Firebase App Hosting with Cloud Run
- **UI**: Bootstrap 5.3.8 + custom SCSS
- **State**: RxJS Observables + BehaviorSubjects (services manage state)

## Pages and Links

- **Links to the app**: only through `src/app/config/app-links.ts`. Set `storesPublished` to `true` when the phone apps are public; the store buttons (`AppButtonsComponent`) then appear everywhere.
- **Old addresses** (`/login`, `/register`, `/dashboard`, `/properties`, ...): redirected by `src/server.ts` using `src/app/config/moved-pages.ts`.
- **Routes**: `src/app/app.routes.ts`. `app.routes.server.ts` prerenders each of them; `/admin/*` renders in the browser and unknown addresses get the "Page Not Found" page with status 404.
- **Administrator page**: `/admin/deletion-requests`, not linked anywhere. `AdminGuard` sends everyone who isn't an administrator to `/admin/login`. `AuthService` exists only for this.
- **`/auth/action`**: verify-email and reset-password links of the app, project `krenter-prod` (`config/app-auth.config.ts`).
- **Texts**: describe only what the app does today. Check the app repo's `docs/app_sections.md` before adding a feature, and update the privacy policy or terms date when their text changes.

## Development Workflows & Commands

```bash
# Start dev server with live reload (default: development config, source maps on)
npm start
# or
ng serve

# Build for production (with SSR, output to dist/)
npm run build
# or
ng build

# Build in watch mode for development
npm run watch

# Unit tests (Vitest runner)
npm test
ng test

# Serve production SSR build locally
npm run serve:ssr:krenter-website

# Run e2e tests (no default framework)
ng e2e
```

**Build Configuration** (`angular.json`):
- SSR entry: `src/server.ts` (Express server)
- Browser entry: `src/main.ts` (Angular app)
- Assets: `public/` folder → static files (logos, icons)
- Styles: Global `src/styles.scss` + component `component.scss`
- Budgets: Initial JS ~500KB, component styles ~4KB (triggers warnings at 80%, errors at 100%)

## Project-Specific Conventions

1. **Async Patterns**: Services use async/await for Firestore operations; components use .subscribe() or async pipe for Observables.
2. **Error Handling**: Services log errors to console; return `{success: false, error: string}` or `null`. Components should check return values & show user feedback.
3. **Bootstrap-first styling policy**: Bootstrap CSS must be the default starting point for component layout, structure, spacing, typography, forms, buttons, grids, cards, badges, alerts, and responsive behavior. Prefer Bootstrap classes in the template first, then use Bootstrap SCSS variables, mixins, and utilities for customizations. Build the UI using Bootstrap before adding any custom CSS.
4. **SCSS and Bootstrap integration**: Use the SCSS version of Bootstrap as the design foundation. Override Bootstrap tokens and theme variables in `src/styles.scss` before importing Bootstrap, and use Bootstrap SCSS mixins/functions/variables wherever custom styling is needed. Write Sass-based styling whenever custom work is required, but keep it minimal and scoped.
5. **When custom CSS is necessary**: Only write component-level CSS when Bootstrap does not provide the needed behavior or visual treatment. Keep custom CSS small, specific, and SCSS-based; prefer Bootstrap utility classes or Bootstrap component modifiers first. If a UI change is layered on top of Bootstrap, implement it as a Bootstrap-aware override using utility classes, theme variables, or minimal SCSS, not ad hoc raw CSS.
6. **Component design workflow**: For every new component or UI change, first structure the markup using Bootstrap grid, spacing utilities, form controls, buttons, and layout classes. If a custom look is needed, extend Bootstrap with SCSS variables or small SCSS rules in the component file only after the Bootstrap structure is in place. Do not start by writing raw CSS for standard layout patterns.

## Key Files for Common Tasks

| Task | Key Files |
|------|-----------|
| Add new route | `src/app/app.routes.ts` → add route entry; create component in `src/app/components/{name}/` |
| Change a link to the app or the stores | `src/app/config/app-links.ts` |
| Update Firestore security | Modify rules in Firebase Console → propagate understanding to `src/app/config/firebase.config.ts` comments |
| Deploy to Firebase | `firebase deploy` (App Hosting); check `apphosting.yaml` + `firebase.json` config; env vars in Cloud Secret Manager |
| Style component | Use `component.scss` (scoped) + Bootstrap classes (global); SCSS imports from `src/styles.scss` if globals needed |

## Integration Points & External Dependencies

- **@angular/fire** (v20.0.1): Firebase SDK wrapper for Auth, Firestore
- **Bootstrap** (v5.3.8): CSS framework imported in templates
- **Express** (v5.2.1): SSR server (only in built app, not source)
- **RxJS** (v7.8.2): Reactive streams (Observables, BehaviorSubject, operators)
- **Firebase Console**: Source of truth for Firestore data, Auth config, deployment settings

## Firebase Configuration

**Config File**: `src/app/config/firebase.config.ts`
- Stores `firebaseConfig` object (apiKey, authDomain, projectId, etc.)
- **Security**: Never commit real credentials; use env vars for production
- Includes detailed setup docs for creating collections & security rules

## Domains

`https://krenter.org` is the main address; `www.krenter.org` only redirects to it, and `app.krenter.org` is the Flutter app in the browser. DNS, redirects and email links: `.agents/skills/krenter-domains/SKILL.md`.

## Common Pitfalls & Debugging

1. **SSR build fails**: Check that services don't access browser APIs (window, localStorage) in constructors; use an `isPlatformBrowser()` guard
2. **An address shows the wrong page**: `movedPageUrl` runs before the Angular routes

## AI Agent Capabilities in This Codebase

You can confidently:
- ✅ Add new components (scaffold with `ng generate component`)
- ✅ Add routes + guards (modify `app.routes.ts`)
- ✅ Create forms (use Angular forms API + Bootstrap classes)
- ✅ Debug auth/data issues (check service state via `authService.currentUser.pipe()`, inspect Firestore rules)
- ✅ Deploy/configure Firebase App Hosting (modify `apphosting.yaml`, use Firebase CLI)

**Do not** (requires manual intervention):
- Modify Firestore security rules (publish manually in Firebase Console)
- Update Firebase credentials (manage in Firebase Console)
- Change SSR configuration (complex rebuild/deploy interaction)

