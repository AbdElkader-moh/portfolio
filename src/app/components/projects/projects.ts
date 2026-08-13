import { Component, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-projects',
  imports: [Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly languageService = inject(LanguageService);
}
