import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
}
@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  // 🔥 Demo cart data (later connect to service/db)
  cartItems = signal<CartItem[]>([
    {
      id: 1,
      name: 'Aura X Pro – Midnight Neon Edition',
      price: 5499,
      qty: 2,
      image: 'hero-vape.png',
    },
    {
      id: 2,
      name: 'Aura Pod – Arctic Blue 6000 Puffs',
      price: 2999,
      qty: 1,
      image: 'aura-x-pro.png',
    },
  ]);

  total = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.price * item.qty, 0)
  );

  increaseQty(item: CartItem): void {
    item.qty++;
    this.cartItems.update((list) => [...list]);
  }

  decreaseQty(item: CartItem): void {
    if (item.qty > 1) {
      item.qty--;
      this.cartItems.update((list) => [...list]);
    }
  }

  removeItem(item: CartItem): void {
    this.cartItems.update((list) => list.filter((x) => x.id !== item.id));
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  checkout(): void {
    console.log('Proceeding to checkout...');
  }
}
