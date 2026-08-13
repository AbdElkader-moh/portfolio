import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface SocialLink {
  label: string;
  href: string;
  icon: 'mail' | 'github' | 'linkedin';
}

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly links: SocialLink[] = [
    { label: 'abdelkader112002@gmail.com', href: 'mailto:abdelkader112002@gmail.com', icon: 'mail' },
    { label: 'github.com/AbdElkader-moh', href: 'https://github.com/AbdElkader-moh', icon: 'github' },
    {
      label: 'linkedin.com/in/abdelkader-abouakkada',
      href: 'https://www.linkedin.com/in/abdelkader-abouakkada-b02616298/',
      icon: 'linkedin',
    },
  ];
}
