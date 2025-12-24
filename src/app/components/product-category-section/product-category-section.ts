import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface ProductCategory {
  key: string;
  name: string;
  label: string;
  description: string;
  tag: string;
  itemsCount: number;
  level: 'Starter' | 'Intermediate' | 'Advanced';
}
@Component({
  selector: 'app-product-category-section',
  imports: [CommonModule],
  templateUrl: './product-category-section.html',
  styleUrl: './product-category-section.css',
})
export class ProductCategorySection {
 readonly categories: ProductCategory[] = [
    {
      key: 'electronic-vapes',
      name: 'Electronic Vape Kits',
      label: 'Full Device Sets',
      description:
        'Rechargeable devices with tuned airflow, long battery life, and consistent output for daily use.',
      tag: 'Core Line',
      itemsCount: 8,
      level: 'Intermediate',
    },
    {
      key: 'disposable-vapes',
      name: 'Disposable Aura Sticks',
      label: 'Grab • Use • Recycle',
      description:
        'Pre-filled, no-fuss sticks built for nights out and quick sessions when you don’t want to manage hardware.',
      tag: 'On-the-go',
      itemsCount: 14,
      level: 'Starter',
    },
    {
      key: 'nicotine-free',
      name: 'Nicotine-Free Collection',
      label: 'Just flavor, no buzz',
      description:
        'Flavor-focused profiles for those who love the ritual but want a clean, nicotine-free experience.',
      tag: 'Zero Nic',
      itemsCount: 10,
      level: 'Starter',
    },
    {
      key: 'accessories',
      name: 'Coils, Pods & Accessories',
      label: 'Keep everything tuned',
      description:
        'Replacement pods, coils, and charging docks that keep your Vape Aura setup running like new.',
      tag: 'Support Gear',
      itemsCount: 12,
      level: 'Advanced',
    },
  ];
}
