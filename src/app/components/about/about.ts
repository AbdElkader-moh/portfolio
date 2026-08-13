import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface EducationItem {
  school: string;
  degree: string;
  period: string;
  location: string;
  detail?: string;
}

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly education: EducationItem[] = [
    {
      school: 'Arab Academy for Science and Technology',
      degree: 'B.Sc. Computer Engineering',
      period: 'Sep 2021 – Jul 2026',
      location: 'Alexandria, Egypt',
      detail: 'Graduated · GPA 3.95',
    },
    {
      school: 'University of Northampton',
      degree: 'B.Sc. Computer Engineering (Dual Degree)',
      period: 'Sep 2023 – Jul 2026',
      location: 'Northampton, England',
      detail: 'Graduated',
    },
  ];

  protected readonly languages = [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'German', level: 'A2' },
  ];
}
