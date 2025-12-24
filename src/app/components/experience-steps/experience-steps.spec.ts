import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExperienceSteps } from './experience-steps';

describe('ExperienceSteps', () => {
  let component: ExperienceSteps;
  let fixture: ComponentFixture<ExperienceSteps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienceSteps]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExperienceSteps);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
