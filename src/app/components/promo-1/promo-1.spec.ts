import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Promo1 } from './promo-1';

describe('Promo1', () => {
  let component: Promo1;
  let fixture: ComponentFixture<Promo1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Promo1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Promo1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
