import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-hero',
  imports: [Reveal],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly stats = [
    { value: '3.95', label: 'GPA' },
    { value: '2', label: 'Dual degrees' },
    { value: '13+', label: 'REST APIs shipped' },
    { value: '2', label: 'Internships' },
  ];
}
