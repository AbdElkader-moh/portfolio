import { Component, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly languageService = inject(LanguageService);
}
