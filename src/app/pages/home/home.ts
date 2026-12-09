import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements AfterViewInit, OnDestroy {
  private http = inject(HttpClient);
  private hostEl = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  isSending = false;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = this.hostEl.nativeElement.querySelectorAll(
      '.skill-card, .skills-mascot-card, .project-card, .resume-card, .resume-panel, .blog-card, .contact-wrapper, .contact-mascot'
    );

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('cartoon-hidden');
            entry.target.classList.add('cartoon-pop');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el: Element) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('cartoon-hidden');
        this.observer?.observe(el);
      }
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  scrollToSection(sectionId: string, event: Event): void {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

  printResume(): void {
    window.print();
  }

  sendMessage(event: SubmitEvent): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);

    const contactData = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      subject: String(formData.get('subject') || '').trim(),
      message: String(formData.get('message') || '').trim()
    };

    this.isSending = true;

    this.http.post<any>('/api/contact', contactData).subscribe({
      next: (response) => {
        alert(response.message || 'Message sent successfully!');
        form.reset();
        this.isSending = false;
      },
      error: (error) => {
        console.error('Contact API Error:', error);

        alert(
          error.error?.message ||
          'Something went wrong. Please try again.'
        );

        this.isSending = false;
      }
    });
  }
}
