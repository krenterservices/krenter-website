import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { appLinks } from '../../config/app-links';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent implements OnInit {
  readonly appLinks = appLinks;
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.setNoIndex('Page Not Found (404)');
    this.seoService.setSeoData({
      title: 'Page Not Found (404) | Krenter Property Management',
      description: 'The requested page could not be found on Krenter. Return to the home page or open the app.',
      robots: 'noindex, nofollow'
    });
  }
}
