import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


interface Product {
  id: number;
  name: string;
  price: number;
  tag?: string;
  strength?: string;
  category: 'new' | 'disposable' | 'coil' | 'battery' | 'eliquid';
  image: string;
}

@Component({
  selector: 'app-all-product',
  imports: [CommonModule,FormsModule],
  templateUrl: './all-product.html',
  styleUrl: './all-product.css',
})
export class AllProductsComponent {

  constructor(private router: Router) {}
  private readonly TEST_IMAGE =
    'aura-x-pro.png'; 

  readonly newArrivals: Product[] = [
    {
      id: 1,
      name: 'Aura X Pro - Neon Drift',
      price: 5499,
      tag: 'New',
      strength: '2% / 5%',
      category: 'new',
      image: this.TEST_IMAGE,
    },
    {
      id: 2,
      name: 'Midnight Aura Limited',
      price: 5999,
      tag: 'Limited',
      strength: '3%',
      category: 'new',
      image: this.TEST_IMAGE,
    },
    {
      id: 3,
      name: 'Aura Pod Kit – Starter',
      price: 3999,
      tag: 'Starter Kit',
      strength: 'Compatible with NIC salts',
      category: 'new',
      image: this.TEST_IMAGE,
    },
  ];

  readonly disposables: Product[] = [
    {
      id: 4,
      name: 'Aura Stick 7500 – Blue Razz Ice',
      price: 2499,
      tag: '7500 puffs',
      strength: '5% NIC salt',
      category: 'disposable',
      image: this.TEST_IMAGE,
    },
    {
      id: 5,
      name: 'Aura Stick 5000 – Mango Freeze',
      price: 2199,
      tag: '5000 puffs',
      strength: '3% NIC salt',
      category: 'disposable',
      image: this.TEST_IMAGE,
    },
    {
      id: 6,
      name: 'Aura Stick 3500 – Classic Mint',
      price: 1899,
      tag: '3500 puffs',
      strength: '2% NIC salt',
      category: 'disposable',
      image: this.TEST_IMAGE,
    },
  ];

  readonly coils: Product[] = [
    {
      id: 7,
      name: 'Aura Mesh Coil 0.8Ω (Pack of 5)',
      price: 1799,
      tag: 'Mesh • RDL / MTL',
      category: 'coil',
      image: this.TEST_IMAGE,
    },
    {
      id: 8,
      name: 'Aura Ceramic Coil 1.2Ω (Pack of 5)',
      price: 1699,
      tag: 'Flavor focus',
      category: 'coil',
      image: this.TEST_IMAGE,
    },
  ];

  readonly batteries: Product[] = [
    {
      id: 9,
      name: 'Aura Power Cell 900mAh',
      price: 2499,
      tag: 'Type-C fast charge',
      category: 'battery',
      image: this.TEST_IMAGE,
    },
    {
      id: 10,
      name: 'Aura Power Cell Mini 650mAh',
      price: 1999,
      tag: 'Compact size',
      category: 'battery',
      image: this.TEST_IMAGE,
    },
  ];

  readonly eLiquids: Product[] = [
    {
      id: 11,
      name: 'Neon Razz – Standard E-Liquid',
      price: 1799,
      tag: 'Regular',
      strength: '0mg / 3mg / 6mg',
      category: 'eliquid',
      image: this.TEST_IMAGE,
    },
    {
      id: 12,
      name: 'Velvet Vanilla – NIC Salt',
      price: 1899,
      tag: 'NIC Salt',
      strength: '20mg / 35mg',
      category: 'eliquid',
      image: this.TEST_IMAGE,
    },
    {
      id: 13,
      name: 'Aurora Mint – NIC Salt',
      price: 1899,
      tag: 'NIC Salt',
      strength: '20mg / 35mg',
      category: 'eliquid',
      image: this.TEST_IMAGE,
    },
  ];

  // placeholder - later you can connect router or modal
  onViewAll(section: string): void {
    console.log('View all clicked for:', section);
  }
onViewDetails(): void {
  this.router.navigate(['/details' ]);
}
}
