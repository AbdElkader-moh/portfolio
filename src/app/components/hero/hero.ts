import { Component, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-hero',
  imports: [Reveal],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly languageService = inject(LanguageService);
}
