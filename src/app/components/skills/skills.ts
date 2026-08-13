import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface SkillGroup {
  title: string;
  icon: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups: SkillGroup[] = [
    {
      title: 'Backend',
      icon: '◆',
      skills: ['Java', 'Spring Boot', 'Spring Cloud', 'REST APIs', 'Microservices'],
    },
    {
      title: 'Data',
      icon: '▤',
      skills: ['SQL', 'PostgreSQL', 'MySQL', 'Kafka'],
    },
    {
      title: 'DevOps & Tooling',
      icon: '◈',
      skills: ['Docker', 'Jenkins', 'CI/CD', 'OpenShift', 'Git'],
    },
    {
      title: 'API & Integration',
      icon: '◇',
      skills: ['Postman', 'Swagger', 'WSO2', 'Eureka Server'],
    },
    {
      title: 'Soft Skills',
      icon: '◎',
      skills: ['Self-motivated', 'Leadership', 'Communication', 'Teamwork', 'Critical thinking'],
    },
  ];
}
