import { Routes } from '@angular/router';

// Lazy load Home Page (SSR-friendly)
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/home/home').then(m => m.HomeComponent),
    title: 'Vape Aura • Home',
  },
  {
path:"about",
loadComponent:()=>
  import('./components/about/about').then(m=>m.About)
  },
{
  path:"products",
loadComponent:()=>
  import('./components/all-product/all-product').then(m=>m.AllProductsComponent)
  },

  {
  path:"details",
loadComponent:()=>
  import('./components/product-details/product-details').then(m=>m.ProductDetailsComponent)
  },
  {
    path:"cart",
loadComponent:()=>
  import('./components/cart/cart').then(m=>m.Cart)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/not-found/not-found').then(
        m => m.NotFound
      ),
    title: '404 • Vape Aura',
  },
];
