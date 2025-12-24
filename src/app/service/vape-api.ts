import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SpotlightFeature {
  label: string;
  value: string;
}

export interface SpotlightData {
  label: string;
  titlePrefix: string;
  highlight: string;
  titleSuffix: string;
  description: string;

  ctaText: string;
  note: string;

  features: SpotlightFeature[];

  topDeviceTitle: string;
  topDeviceSubtitle: string;
  topChipLabel: string;

  auraDensityLabel: string;
  auraDensityValue: string;
  idealUsageLabel: string;
  idealUsageValue: string;

  image: string;
  imageAlt: string;
}


export interface HeroHighlight {
  label: string;
  value: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  tagline: string;
  badge: string;
  primaryCta: string;
  secondaryCta: string;
  bgImage: string;
  highlights: HeroHighlight[];
}

@Injectable({
  providedIn: 'root',
})
export class VapeApiService {
  private readonly baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getHero(): Observable<HeroData> {
    return this.http.get<HeroData>(`${this.baseUrl}/hero`);
  }

  getSpotlight(): Observable<SpotlightData> {
  return this.http.get<SpotlightData>(`${this.baseUrl}/spotlight`);
}

}
