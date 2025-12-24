import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface ProductDetail {
  id: number;
  name: string;
  price: number;
  tag?: string;
  strength?: string;
  category: string;
  description: string;
  highlights: string[];
  images: string[];
}

@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent {
  readonly product: ProductDetail = {
    id: 1,
    name: 'Aura X Pro – Midnight Neon Edition',
    price: 5499,
    tag: 'New Arrival',
    strength: 'Compatible with NIC salts & regular e-liquid',
    category: 'Device',
    description:
      'Aura X Pro is built for smooth, consistent draws with a compact body and a clean, glowing silhouette. Designed for night drives, studio sessions, and everyday carry.',
    highlights: [
      'Type-C fast charging • all-day battery',
      'Balanced airflow for smooth MTL / RDL draws',
      'Supports both freebase and NIC salt e-liquids',
      'Matte soft-touch finish with subtle neon aura',
    ],
  images: [
      'aura-x-pro.png',
      'hero-vape.png',
      'aura-x-pro.png',
      'hero-vape.png',
    ],
  };

  selectedImageIndex = 0;
  quantity = 1;
  addedToCart = false;

  get selectedImage(): string {
    return this.product.images[this.selectedImageIndex];
  }

  get total(): number {
    return this.product.price * this.quantity;
  }

  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  increaseQty(): void {
    this.quantity++;
  }

  decreaseQty(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    this.addedToCart = true;
    setTimeout(() => (this.addedToCart = false), 2500);
    console.log('Add to cart:', {
      productId: this.product.id,
      qty: this.quantity,
      total: this.total,
    });
  }
}
