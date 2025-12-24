import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


interface FlavorMood {
  label: string;
  mood: string;
  description: string;
  intensity: 'Light' | 'Medium' | 'Bold';
}
@Component({
  selector: 'app-flavor-mood-section',
  imports: [CommonModule,FormsModule],
  templateUrl: './flavor-mood-section.html',
  styleUrl: './flavor-mood-section.css',
})
export class FlavorMoodSection {
 readonly moods: FlavorMood[] = [
    {
      label: 'Night Drive',
      mood: 'Cool • Focused • Minimal',
      description:
        'Crisp mint and subtle ice for those late playlists, clean headspace, and soft clouds.',
      intensity: 'Light',
    },
    {
      label: 'Lo-Fi Lounge',
      mood: 'Warm • Cozy • Smooth',
      description:
        'Berry notes with a velvet finish for relaxed sessions and slow conversations.',
      intensity: 'Medium',
    },
    {
      label: 'City Neon',
      mood: 'Bright • Loud • Electric',
      description:
        'Citrus bursts with a sharp edge when you want your flavor to match the skyline.',
      intensity: 'Bold',
    },
    {
      label: 'Cloud Studio',
      mood: 'Creative • Airy • Balanced',
      description:
        'Rounded flavors tuned for longer sessions, low harshness, and steady creativity.',
      intensity: 'Medium',
    },
  ];
}
