import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-travelmate-case-study',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './travelmate-case-study.html',
  styleUrl: './travelmate-case-study.scss'
})
export class TravelmateCaseStudy {
  projectName = 'TravelMate';
}