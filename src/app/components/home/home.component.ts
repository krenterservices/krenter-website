import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { appLinks } from '../../config/app-links';
import { SeoService } from '../../services/seo.service';
import { AppButtonsComponent } from '../app-buttons/app-buttons.component';

/** Shown on the page and given to search engines, so the two can't differ. */
const faqs = [
  {
    question: 'What is Krenter and who is it for?',
    answer:
      'Krenter is an app for people who rent out a home and the people who live in it. Owners manage their properties, renters and leases; renters see their agreement, pay or record their rent, and report repairs.'
  },
  {
    question: 'How is rent paid?',
    answer:
      'It depends on the country. In the United States, by bank account (ACH) or card through Stripe; a service fee is added and shown before you pay. In India, directly to the owner by UPI, bank transfer or cash. In the United Arab Emirates, directly to the owner by bank transfer or cash. Every lease has a payment schedule and receipts.'
  },
  {
    question: 'How do renters report a repair?',
    answer:
      'Open your rental in the app, choose the type of problem and describe it. The owner sees the request in the app and closes it when the work is done.'
  },
  {
    question: 'Do I need to install anything?',
    answer:
      'No. Krenter runs in your browser at app.krenter.org. It is also made for iPhone, iPad and Android, with the same account.'
  },
  {
    question: 'Can I search for a home to rent on Krenter?',
    answer:
      'No. Krenter does not list homes for rent. It is for owners and renters who already have an agreement or are about to sign one.'
  }
];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, AppButtonsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private readonly seoService = inject(SeoService);
  readonly appLinks = appLinks;
  readonly faqs = faqs;

  ngOnInit(): void {
    this.seoService.setSeoData({
      title: 'Krenter | Property Management Platform for Landlords & Tenants',
      description:
        'Krenter is one app for landlords and tenants: rental agreements signed on your phone, rent payments and receipts, documents, maintenance requests and messages. On your phone or in your browser.',
      keywords:
        'property management, rent collection, pay rent online, landlord software, tenant maintenance requests, rental service requests, lease management, rental agreement app, Krenter',
      canonicalUrl: 'https://krenter.org/',
      ogTitle: 'Krenter - Smart Property Management for Landlords & Tenants',
      ogDescription:
        'Rental agreements, rent, documents, maintenance requests and messages for owners and renters, in one app.',
      ogImage: '/krenter-logo.png',
      schemaJson: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Krenter',
          url: 'https://krenter.org/'
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'ONE FAMILY SERVICES LLC',
          url: 'https://krenter.org',
          logo: 'https://krenter.org/krenter-logo.png',
          sameAs: ['https://www.youtube.com/@Krenter-service'],
          contactPoint: {
            '@type': 'ContactPoint',
            email: 'service@krenter.org',
            contactType: 'Customer Support'
          }
        },
        {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Krenter Rental Management',
          url: appLinks.webApp,
          operatingSystem: 'Web, iOS, Android',
          applicationCategory: 'BusinessApplication',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD'
          },
          description:
            'Rental agreements, rent payments and receipts, documents, maintenance requests and messages for owners and renters.'
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
        }
      ]
    });
  }
}
