import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlavorMoodSection } from './flavor-mood-section';

describe('FlavorMoodSection', () => {
  let component: FlavorMoodSection;
  let fixture: ComponentFixture<FlavorMoodSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlavorMoodSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlavorMoodSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
