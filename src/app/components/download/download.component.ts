import { Component, OnInit, inject, input } from '@angular/core';
import { appLinks } from '../../config/app-links';
import { SeoService } from '../../services/seo.service';

/** `/download`: where the app's emails send people to get KRenter. */
@Component({
  selector: 'app-download',
  standalone: true,
  templateUrl: './download.component.html',
})
export class DownloadComponent implements OnInit {
  readonly links = appLinks;
  readonly storesPublished = input<boolean>(appLinks.storesPublished);
  readonly iosTest = input<string>(appLinks.iosTest);
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.setSeoData({
      title: 'Get the KRenter App | Krenter Property Management',
      description: 'Use KRenter in your browser, or install it on your phone.',
      canonicalUrl: 'https://krenter.org/download',
      // The test links are for people who were invited
      robots: appLinks.storesPublished ? 'index, follow' : 'noindex, follow',
    });
  }
}
