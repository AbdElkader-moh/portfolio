import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface ProjectItem {
  name: string;
  period: string;
  description: string;
  points: string[];
  tags: string[];
}

@Component({
  selector: 'app-projects',
  imports: [Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly items: ProjectItem[] = [
    {
      name: 'IoT Monitoring System',
      period: 'Spring 2026',
      description:
        'A full-stack environmental and traffic monitoring platform with real-time dashboards, filtering, sorting, and threshold-based alerts.',
      points: [
        'REST APIs and scheduled jobs simulate and persist sensor readings (traffic, air pollution, street lighting) on a 1–5 minute cycle.',
        'Containerized all services with Docker; Jenkins CI/CD pipeline automates build, test, and deployment.',
        'Backend and frontend test coverage via Postman API tests and Selenium (Page Object Model) UI regression tests.',
      ],
      tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Jenkins', 'Selenium'],
    },
    {
      name: 'Virtual Bank System',
      period: 'Jul 2025',
      description:
        'A distributed virtual banking system built as 5 Spring Boot microservices, following a domain-driven microservices architecture.',
      points: [
        'Configured a WSO2 API Gateway exposing 4 public APIs and 1 API product.',
        'Tested all endpoints with Postman and validated inter-service communication using WebClient and asynchronous flows.',
      ],
      tags: ['Java', 'Spring Boot', 'WSO2', 'SQL', 'Kafka', 'Postman'],
    },
  ];
}
