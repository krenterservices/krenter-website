import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { appLinks } from '../../config/app-links';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './support.component.html',
  styleUrl: './support.component.scss'
})
export class SupportComponent implements OnInit {
  readonly appLinks = appLinks;
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.setSeoData({
      title: 'Support Center & FAQs | Krenter Property Management',
      description:
        'Get help with Krenter property management platform. Find answers to common questions about rent payments, maintenance requests, your account, and using Krenter in your browser.',
      keywords:
        'Krenter support, property management help, landlord questions, tenant service help, rent payment support',
      canonicalUrl: 'https://krenter.org/support',
      ogTitle: 'Support Center & FAQs | Krenter Property Management',
      ogDescription:
        'Need help managing properties or paying rent? Visit Krenter support center for answers and contact information.',
      schemaJson: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I add a new property?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Open the I Own tab and add a property with its address, details and photos. Then add your renter, the rent and the lease dates.'
            }
          },
          {
            '@type': 'Question',
            name: 'How do I manage my rentals?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Owners find their properties in the I Own tab, and renters find their home in the I Rent tab.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is my personal and payment information secure?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, all personal and payment information is encrypted with industry-standard protocols, TLS in transit, and AES encryption at rest.'
            }
          }
        ]
      }
    });
  }
}

