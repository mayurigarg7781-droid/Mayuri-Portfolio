import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MedicareCaseStudy } from './medicare-case-study';

describe('MedicareCaseStudy', () => {
  let component: MedicareCaseStudy;
  let fixture: ComponentFixture<MedicareCaseStudy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicareCaseStudy],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(MedicareCaseStudy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
