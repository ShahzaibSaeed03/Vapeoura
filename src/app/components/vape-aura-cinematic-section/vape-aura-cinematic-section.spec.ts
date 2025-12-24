import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VapeAuraCinematicSection } from './vape-aura-cinematic-section';

describe('VapeAuraCinematicSection', () => {
  let component: VapeAuraCinematicSection;
  let fixture: ComponentFixture<VapeAuraCinematicSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VapeAuraCinematicSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VapeAuraCinematicSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
