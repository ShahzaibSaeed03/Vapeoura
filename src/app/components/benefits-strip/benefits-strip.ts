import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';



interface Benefit {
  icon: string;
  title: string;
  subtitle: string;
}
@Component({
  selector: 'app-benefits-strip',
  imports: [CommonModule,FormsModule],
  templateUrl: './benefits-strip.html',
  styleUrl: './benefits-strip.css',
})
export class BenefitsStrip {
  readonly benefits: Benefit[] = [
    {
      icon: '⚡',
      title: 'Fast Experience',
      subtitle: 'Optimized for quick hits & low latency UI.',
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      subtitle: 'Data handling ready for secure backends.',
    },
    {
      icon: '🎨',
      title: 'Aura-Level Design',
      subtitle: 'Consistent, modern visuals across the site.',
    },
  ];
}
