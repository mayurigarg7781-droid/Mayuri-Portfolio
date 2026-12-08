import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-medicare-case-study',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './medicare-case-study.html',
  styleUrl: './medicare-case-study.scss'
})
export class MedicareCaseStudy {
  projectName = 'MediCare';
}