import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-promo-1',
  imports: [CommonModule],
  templateUrl: './promo-1.html',
  styleUrl: './promo-1.css',
})
export class Promo1 {
 readonly banners = [
    'vape-promo-1.jpeg',
  

  ];
}
