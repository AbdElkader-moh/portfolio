import { Component, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly languageService = inject(LanguageService);
}
