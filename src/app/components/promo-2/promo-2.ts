import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-promo-2',
  imports: [CommonModule],
  templateUrl: './promo-2.html',
  styleUrl: './promo-2.css',
})
export class Promo2 {
 readonly banners = [
    'vape-promo-2.jpeg',
        'vape-promo-3.jpeg',



  ];
}
