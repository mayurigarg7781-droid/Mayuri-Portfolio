import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { TravelmateCaseStudy } from './travelmate-case-study';

describe('TravelmateCaseStudy', () => {
  let component: TravelmateCaseStudy;
  let fixture: ComponentFixture<TravelmateCaseStudy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelmateCaseStudy],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TravelmateCaseStudy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
