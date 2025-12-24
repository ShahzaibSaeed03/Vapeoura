import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VapeShowcase } from './vape-showcase';

describe('VapeShowcase', () => {
  let component: VapeShowcase;
  let fixture: ComponentFixture<VapeShowcase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VapeShowcase]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VapeShowcase);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
