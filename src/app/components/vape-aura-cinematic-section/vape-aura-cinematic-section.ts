import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface AuraScene {
  title: string;
  description: string;
  tag: string;
}
@Component({
  selector: 'app-vape-aura-cinematic-section',
  imports: [CommonModule],
  templateUrl: './vape-aura-cinematic-section.html',
  styleUrl: './vape-aura-cinematic-section.css',
})
export class VapeAuraCinematicSection {
 readonly scenes: AuraScene[] = [
    {
      title: 'Rooftop skyline session',
      description:
        'Soft breeze, low city noise, and a cool mint profile that keeps the moment clean, not overwhelming.',
      tag: 'Cool & minimal',
    },
    {
      title: 'Late-night studio focus',
      description:
        'Warm berry mixes with soft vanilla notes – tuned for long edits, coding, or design sprints.',
      tag: 'Deep focus',
    },
    {
      title: 'Neon city walk',
      description:
        'Electric citrus with a crisp finish. A profile that feels like walking through signs and reflections.',
      tag: 'High energy',
    },
  ];
}
