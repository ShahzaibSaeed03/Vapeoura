import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface VapeCard {
  name: string;
  flavor: string;
  tag: string;
  strength: string;
  badge?: string;
}


@Component({
  selector: 'app-vape-showcase',
  imports: [CommonModule],
  templateUrl: './vape-showcase.html',
  styleUrl: './vape-showcase.css',
})
export class VapeShowcase {
  readonly cards: VapeCard[] = [
    {
      name: 'Neon Drift',
      flavor: 'Blue Razz • Citrus Ice',
      tag: 'Night-out favorite',
      strength: 'Standard / Low Nic',
      badge: 'Best Seller',
    },
    {
      name: 'Aurora Mist',
      flavor: 'Cool Mint • Soft Vanilla',
      tag: 'Minimal throat hit',
      strength: 'Nicotine-Free',
      badge: 'Clean Hit',
    },
    {
      name: 'Velvet Ember',
      flavor: 'Dark Berry • Mild Tobacco',
      tag: 'Balanced & warm',
      strength: 'Smooth Medium',
    },
  ];
}
