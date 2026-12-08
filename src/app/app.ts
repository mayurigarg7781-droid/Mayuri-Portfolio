import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  protected readonly title = signal('mayuri-portfolio');

  private http = inject(HttpClient);

  get currentUrl(): string {
    return window.location.pathname;
  }

  isSending = false;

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