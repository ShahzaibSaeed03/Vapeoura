import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VapeSpotlightSection } from './vape-spotlight-section';

describe('VapeSpotlightSection', () => {
  let component: VapeSpotlightSection;
  let fixture: ComponentFixture<VapeSpotlightSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VapeSpotlightSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VapeSpotlightSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
