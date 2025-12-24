import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCategorySection } from './product-category-section';

describe('ProductCategorySection', () => {
  let component: ProductCategorySection;
  let fixture: ComponentFixture<ProductCategorySection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCategorySection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCategorySection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
