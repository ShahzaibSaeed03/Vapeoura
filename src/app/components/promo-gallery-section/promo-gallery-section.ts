import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-promo-gallery-section',
  imports: [CommonModule],
  templateUrl: './promo-gallery-section.html',
  styleUrl: './promo-gallery-section.css',
})
export class PromoGallerySection {
  readonly banners = [
    'vape-promo-1.jpeg',
    'vape-promo-2.jpeg',
    'vape-promo-3.jpeg',
    'vape-promo-4.jpeg',

  ];
}
