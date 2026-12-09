import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ShopeaseCaseStudy } from './shopease-case-study';

describe('ShopeaseCaseStudy', () => {
  let component: ShopeaseCaseStudy;
  let fixture: ComponentFixture<ShopeaseCaseStudy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopeaseCaseStudy],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ShopeaseCaseStudy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
