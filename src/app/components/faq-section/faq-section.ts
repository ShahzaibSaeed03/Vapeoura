import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
  tag?: string;
}

@Component({
  selector: 'app-faq-section',
  imports: [CommonModule],
  templateUrl: './faq-section.html',
  styleUrl: './faq-section.css',
})
export class FaqSection {
readonly faqs: FaqItem[] = [
    {
      question: 'Is Vape Aura ready for a real backend?',
      answer:
        'Yes. The UI is structured around clean components and typed data models, so you can swap mock JSON or localhost:3000 with a secure Java API later.',
      tag: 'Development',
    },
    {
      question: 'Does this support nicotine-free flavors?',
      answer:
        'Absolutely. The flavor mood system is content-driven – you can flag nicotine-free devices, strengths, and warnings directly from your data source.',
      tag: 'Product',
    },
    {
      question: 'Is the site optimized for speed?',
      answer:
        'The layout is SSR-friendly, uses Tailwind for lean styles, and keeps scripts minimal, so first paint and time-to-interaction stay fast.',
      tag: 'Performance',
    },
    {
      question: 'How do you keep things secure?',
      answer:
        'No secrets are stored in the front-end. Later, you can add token-based auth, HTTPS-only APIs, and strict CORS. The UI is already structured for that.',
      tag: 'Security',
    },
  ];
}
