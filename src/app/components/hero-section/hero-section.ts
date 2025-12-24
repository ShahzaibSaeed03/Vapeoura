import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Meta, Title } from '@angular/platform-browser';
import { HeroData, VapeApiService } from '../../service/vape-api';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-section.html',
  styleUrls: ['./hero-section.css'],
})
export class HeroSection implements OnInit {
  hero$!: Observable<HeroData>;

  constructor(private api: VapeApiService, private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.hero$ = this.api.getHero();

    // basic SEO meta tags
    this.title.setTitle('Vape Aura | Next-Gen Vaping Experience');
    this.meta.updateTag({
      name: 'description',
      content:
        'Premium vape devices, bold flavors, and smooth, nicotine-free options — explore the Aura in every puff.',
    });
  }
}
