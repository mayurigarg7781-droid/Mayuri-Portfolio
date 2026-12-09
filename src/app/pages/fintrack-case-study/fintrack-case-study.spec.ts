import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FintrackCaseStudy } from './fintrack-case-study';

describe('FintrackCaseStudy', () => {
  let component: FintrackCaseStudy;
  let fixture: ComponentFixture<FintrackCaseStudy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FintrackCaseStudy],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(FintrackCaseStudy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
