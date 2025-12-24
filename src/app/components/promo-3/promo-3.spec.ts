import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Promo3 } from './promo-3';

describe('Promo3', () => {
  let component: Promo3;
  let fixture: ComponentFixture<Promo3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Promo3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Promo3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
