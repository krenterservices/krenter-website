import { Component, input } from '@angular/core';
import { appLinks } from '../../config/app-links';

/**
 * "Open in your browser", plus the store buttons once the phone apps are
 * public (`appLinks.storesPublished`).
 */
@Component({
  selector: 'app-app-buttons',
  standalone: true,
  template: `
    <div class="d-flex flex-wrap gap-2">
      <a [href]="links.webApp" class="btn btn-sm d-inline-flex align-items-center gap-2 py-2 px-3" [class]="buttonClass()">
        <i class="bi bi-globe" aria-hidden="true"></i>
        <span>Open in your browser</span>
      </a>
      @if (storesPublished()) {
        <a [href]="links.appStore" target="_blank" rel="noopener noreferrer" class="btn btn-sm d-inline-flex align-items-center gap-2 py-2 px-3" [class]="buttonClass()">
          <img src="/AppIcons/appstore.png" alt="" height="18" />
          <span>App Store</span>
        </a>
        <a [href]="links.googlePlay" target="_blank" rel="noopener noreferrer" class="btn btn-sm d-inline-flex align-items-center gap-2 py-2 px-3" [class]="buttonClass()">
          <img src="/AppIcons/playstore.png" alt="" height="18" />
          <span>Google Play</span>
        </a>
      }
    </div>
  `,
})
export class AppButtonsComponent {
  readonly links = appLinks;
  readonly buttonClass = input('btn-outline-dark');
  readonly storesPublished = input<boolean>(appLinks.storesPublished);
}
