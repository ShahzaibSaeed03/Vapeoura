import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BenefitsStrip } from './benefits-strip';

describe('BenefitsStrip', () => {
  let component: BenefitsStrip;
  let fixture: ComponentFixture<BenefitsStrip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BenefitsStrip]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BenefitsStrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
