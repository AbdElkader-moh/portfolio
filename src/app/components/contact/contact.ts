import { Component, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly languageService = inject(LanguageService);
}
