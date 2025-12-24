import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Promo2 } from './promo-2';

describe('Promo2', () => {
  let component: Promo2;
  let fixture: ComponentFixture<Promo2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Promo2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Promo2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
