import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { SpotlightData, VapeApiService } from '../../service/vape-api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vape-spotlight-section',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './vape-spotlight-section.html',
  styleUrl: './vape-spotlight-section.css',
})
export class VapeSpotlightSection implements OnInit {
  spotlight$!: Observable<SpotlightData>;

  constructor(private api: VapeApiService) {}

  ngOnInit(): void {
    this.spotlight$ = this.api.getSpotlight();
  }
}
