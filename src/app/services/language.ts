import { Injectable, signal, effect, computed } from '@angular/core';
import { CONTENT, type PortfolioContent } from '../i18n/content';

export type Lang = 'en' | 'ar';

const STORAGE_KEY = 'portfolio-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(this.getInitialLang());

  readonly dir = computed<'ltr' | 'rtl'>(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));

  readonly t = computed<PortfolioContent>(() => CONTENT[this.lang()]);

  constructor() {
    effect(() => {
      const lang = this.lang();
      document.documentElement.setAttribute('lang', lang);
      document.documentElement.setAttribute('dir', this.dir());
      localStorage.setItem(STORAGE_KEY, lang);
    });
  }

  toggle(): void {
    this.lang.set(this.lang() === 'en' ? 'ar' : 'en');
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  private getInitialLang(): Lang {
    const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (stored === 'en' || stored === 'ar') {
      return stored;
    }
    return 'en';
  }
}
