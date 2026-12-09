import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { JournalArticle } from './journal-article';

describe('JournalArticle', () => {
  let component: JournalArticle;
  let fixture: ComponentFixture<JournalArticle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalArticle],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(JournalArticle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
