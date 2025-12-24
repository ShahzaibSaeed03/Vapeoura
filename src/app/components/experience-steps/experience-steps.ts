import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AuraStep {
  step: number;
  title: string;
  description: string;
  hint: string;
}
@Component({
  selector: 'app-experience-steps',
  imports: [CommonModule,FormsModule],
  templateUrl: './experience-steps.html',
  styleUrl: './experience-steps.css',
})
export class ExperienceSteps {
readonly steps: AuraStep[] = [
    {
      step: 1,
      title: 'Pick your Aura device',
      description:
        'Select from sleek devices tuned for smooth hits, battery life, and your preferred style.',
      hint: 'Ideal for first-time setup.',
    },
    {
      step: 2,
      title: 'Lock in your flavor mood',
      description:
        'Use the mood grid to match your flavor to the night – minty, warm, electric, or low-key.',
      hint: 'Supports nicotine-free setups.',
    },
    {
      step: 3,
      title: 'Sync with your profile (later)',
      description:
        'When your backend is live, plug in secure auth, saved preferences, and cloud history.',
      hint: 'Built to pair with a secure Java API.',
    },
    {
      step: 4,
      title: 'Enjoy the Aura experience',
      description:
        'Fast UI, low friction, and a clean layout so you stay in the moment, not in menus.',
      hint: 'SSR-ready for instant perceived speed.',
    },
  ];
}
