import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { backgroundChecks } from '../../config/background-check-providers';
import { SeoService } from '../../services/seo.service';

/**
 * `/background-checks`: who carries out a background check and what KRenter's
 * part is. Made to be sent to renters, owners and the companies. The phone apps
 * may link here, so it says nothing about prices or where to buy a check.
 */
@Component({
  selector: 'app-background-checks',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './background-checks.component.html',
})
export class BackgroundChecksComponent implements OnInit {
  readonly checks = backgroundChecks;
  readonly lastUpdated = 'December 31, 2026';
  readonly contactEmail = 'service@krenter.org';
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.setSeoData({
      title: 'Background Checks: Who Does What | KRenter',
      description:
        'KRenter does not carry out background checks itself. See which companies do, what they receive, what KRenter never does, and what renters and owners should know.',
      canonicalUrl: 'https://krenter.org/background-checks',
      ogType: 'article',
    });
  }
}
