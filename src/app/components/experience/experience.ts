import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly items: ExperienceItem[] = [
    {
      company: 'DXC Technology',
      role: 'Software Engineer Intern',
      period: 'May 2026 – Jul 2026',
      location: 'Alexandria, Egypt',
      points: [
        'Built RESTful APIs in Spring Boot to ingest and serve simulated IoT sensor data (traffic, air pollution, street lighting), with scheduled jobs generating new readings every 1–5 minutes.',
        'Designed PostgreSQL/MySQL schemas with enum-constrained fields and implemented a configurable threshold engine to trigger real-time alerts and notifications.',
        'Containerized backend, frontend, and database services with Docker and built a Jenkins CI/CD pipeline for automated build, test, and deployment.',
        'Designed and implemented an OpenShift deployment pipeline for containerized services.',
        'Validated API correctness with Postman test suites and contributed to Selenium-based frontend regression testing.',
      ],
    },
    {
      company: 'Ejada',
      role: 'Software Engineer Intern',
      period: 'Jul 2025 – Aug 2025',
      location: 'Alexandria, Egypt',
      points: [
        'Developed 8 RESTful APIs using Spring Boot, following clean architecture principles.',
        'Integrated backend services across a 4-microservice architecture using Eureka Server, Spring Cloud, and Docker.',
        'Designed and documented API endpoints with Swagger for easy testing and client integration.',
      ],
    },
  ];
}
