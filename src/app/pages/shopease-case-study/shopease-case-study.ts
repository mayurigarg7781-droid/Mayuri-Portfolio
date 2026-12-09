import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shopease-case-study',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shopease-case-study.html',
  styleUrl: './shopease-case-study.scss'
})
export class ShopeaseCaseStudy {
  projectName = 'ShopEase';

  scrollToOverview(event: Event): void {
    event.preventDefault();
    document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' });
  }
}