import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { vi } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render portfolio home page on root route', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Designing');
    expect(compiled.querySelector('.hero-mascot-badge img')?.getAttribute('src')).toBe('/images/cartoon-hero.jpg');
    expect(compiled.querySelector('.skills-mascot-card img')?.getAttribute('src')).toBe('/images/cartoon-creative.jpg');
    expect(compiled.querySelector('.contact-mascot img')?.getAttribute('src')).toBe('/images/cartoon-contact.jpg');
  });

  it('should render resume section with experience, education, skills and print trigger', async () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const resumeSection = compiled.querySelector('#resume');
    expect(resumeSection).toBeTruthy();
    expect(resumeSection?.textContent).toContain('Medantrik Medtech');
    expect(resumeSection?.textContent).toContain('Sahir Impex Pvt Ltd');
    expect(resumeSection?.textContent).toContain('DUCAT India');
    expect(resumeSection?.textContent).toContain('NEXUS-UI');
    expect(resumeSection?.textContent).toContain('Shobhit University Gangoh');

    const printBtn = compiled.querySelector<HTMLButtonElement>('.resume-print-btn');
    expect(printBtn).toBeTruthy();
    printBtn?.click();
    expect(printSpy).toHaveBeenCalledTimes(1);

    printSpy.mockRestore();
  });

  it('should open every case study on single click and scroll to top', async () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    const cases = [
      { path: '/project/shopease', selector: 'app-shopease-case-study' },
      { path: '/project/fintrack', selector: 'app-fintrack-case-study' },
      { path: '/project/travelmate', selector: 'app-travelmate-case-study' },
      { path: '/project/medicare', selector: 'app-medicare-case-study' },
    ];

    for (let i = 0; i < cases.length; i++) {
      await router.navigateByUrl('/');
      await fixture.whenStable();
      scrollToSpy.mockClear();

      const visualCards = compiled.querySelectorAll<HTMLAnchorElement>('a.project-visual');
      expect(visualCards.length).toBe(4);
      visualCards[i].click();
      await fixture.whenStable();

      expect(router.url).toBe(cases[i].path);
      expect(compiled.querySelector(cases[i].selector)).toBeTruthy();
      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        left: 0,
        behavior: 'instant',
      });
    }

    expect(compiled.querySelectorAll('a.project-open-link').length).toBe(0);

    scrollToSpy.mockRestore();
  });

  it('should open all 3 design journal articles with full content on single click', async () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    const articles = [
      {
        path: '/journal/ui-vs-ux-design',
        heading: 'UI vs UX Design: Understanding the difference.',
        keyword: 'What UX Design actually owns',
      },
      {
        path: '/journal/figma-workflow',
        heading: 'From ideas to interfaces: My Figma workflow.',
        keyword: 'Grayscale wireframes for structure first',
      },
      {
        path: '/journal/power-of-simplicity',
        heading: 'Why simplicity is the secret behind great design.',
        keyword: 'Whitespace is an active design tool',
      },
    ];

    for (let i = 0; i < articles.length; i++) {
      await router.navigateByUrl('/');
      await fixture.whenStable();
      scrollToSpy.mockClear();

      const readLinks = compiled.querySelectorAll<HTMLAnchorElement>('a.blog-read-link');
      expect(readLinks.length).toBe(3);
      readLinks[i].click();
      await fixture.whenStable();

      expect(router.url).toBe(articles[i].path);
      const articleEl = compiled.querySelector('app-journal-article');
      expect(articleEl).toBeTruthy();
      expect(articleEl?.querySelector('h1')?.textContent).toContain(articles[i].heading);
      expect(articleEl?.textContent).toContain(articles[i].keyword);
      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        left: 0,
        behavior: 'instant',
      });
    }

    scrollToSpy.mockRestore();
  });
});
