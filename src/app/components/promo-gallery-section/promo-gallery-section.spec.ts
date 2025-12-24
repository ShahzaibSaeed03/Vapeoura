import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromoGallerySection } from './promo-gallery-section';

describe('PromoGallerySection', () => {
  let component: PromoGallerySection;
  let fixture: ComponentFixture<PromoGallerySection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromoGallerySection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PromoGallerySection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
