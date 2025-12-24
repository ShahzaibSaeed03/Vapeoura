import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface NavItem {
  label: string;
  path?: string;
  children?: NavItem[];
}
@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isMobileMenuOpen = false;
  cartCount = 2;
  navItems: NavItem[] = [
    { label: 'Home', path: '/' },
    { label: 'All Products', path: '/products' },
    { label: 'New Arrivals', path: '/new-arrivals' },
    { label: 'All Disposable', path: '/disposable' },
    {
      label: 'Accessories',
      path: '/accessories',
      children: [
        { label: 'Batteries', path: '/accessories/batteries' },
        { label: 'Pods & Coils', path: '/accessories/pods-coils' },
      ],
    },
    {
      label: 'E-Liquid',
      path: '/e-liquid',
      children: [
        { label: 'All E-Liquid', path: '/e-liquid/all' },
        { label: 'NIC Salt', path: '/e-liquid/nic-salt' },
      ],
    },
    { label: 'About', path: '/about' },
  ];

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}

