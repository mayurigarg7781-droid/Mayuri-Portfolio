import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-fintrack-case-study',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './fintrack-case-study.html',
  styleUrl: './fintrack-case-study.scss'
})
export class FintrackCaseStudy {
  projectName = 'FinTrack';
}