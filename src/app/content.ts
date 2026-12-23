// Tous les textes du site sont ici. Les passages entre [crochets] sont à remplacer.
// Un lien laissé vide ('') n'est pas affiché.

export type Lang = 'de' | 'en';

export interface Step {
  period: string;
  title: string;
  place: string;
}

export interface Project {
  title: string;
  description: string;
  role: string;
  stack: string[];
  link: string;
}

export interface Content {
  role: string;
  intro: string;
  nav: { projects: string; skills: string; contact: string };
  pathLabel: string;
  path: Step[];
  projects: Project[];
  projectLink: string;
  skills: { name: string; items: string }[];
  contactText: string;
}

export const profile = {
  name: 'Yannick Noubissi',
  email: 'name@example.com',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
};

export const content: Record<Lang, Content> = {
  de: {
    role: 'Frontend-Entwicklung und Process Mining',
    intro:
      'Ich entwickle Weboberflächen mit Angular und automatisiere Abläufe, die sonst von Hand erledigt werden.',
    nav: { projects: 'Projekte', skills: 'Kenntnisse', contact: 'Kontakt' },
    pathLabel: 'Werdegang',
    path: [
      { period: '2022 bis 2023', title: 'Informatikstudium', place: 'RPTU Kaiserslautern' },
      { period: 'Ab 2023', title: 'B.Sc. Angewandte Informatik', place: 'Hochschule Worms' },
      { period: 'Seit Mai 2025', title: 'Werkstudent', place: 'KSB, Frankenthal' },
    ],
    projects: [
      {
        title: '[Projekt 1]',
        description: '[Welches Problem löst das Projekt, und was ist dabei herausgekommen?]',
        role: '[Deine Rolle]',
        stack: ['Angular', 'TypeScript', 'SCSS'],
        link: '',
      },
      {
        title: '[Projekt 2]',
        description: '[Welches Problem löst das Projekt, und was ist dabei herausgekommen?]',
        role: '[Deine Rolle]',
        stack: ['Celonis', 'PQL'],
        link: '',
      },
      {
        title: '[Projekt 3]',
        description: '[Welches Problem löst das Projekt, und was ist dabei herausgekommen?]',
        role: '[Deine Rolle]',
        stack: ['[Technologie]'],
        link: '',
      },
    ],
    projectLink: 'Projekt ansehen',
    skills: [
      { name: 'Frontend', items: 'Angular, TypeScript, SCSS' },
      { name: 'Process Mining', items: 'Celonis, PQL, SQL' },
      { name: 'Automatisierung', items: 'Celonis Action Flows' },
      { name: 'Sprachen', items: 'Französisch, Englisch, Deutsch (C2), Italienisch (B2)' },
    ],
    contactText: 'Schreib mir gerne eine E-Mail.',
  },
  en: {
    role: 'Frontend development and process mining',
    intro: 'I build web interfaces with Angular and automate work that is otherwise done by hand.',
    nav: { projects: 'Projects', skills: 'Skills', contact: 'Contact' },
    pathLabel: 'Education and work',
    path: [
      { period: '2022 to 2023', title: 'Computer science studies', place: 'RPTU Kaiserslautern' },
      { period: 'From 2023', title: 'B.Sc. Applied Computer Science', place: 'Hochschule Worms' },
      { period: 'Since May 2025', title: 'Working student', place: 'KSB, Frankenthal' },
    ],
    projects: [
      {
        title: '[Project 1]',
        description: '[What problem does the project solve, and what was the result?]',
        role: '[Your role]',
        stack: ['Angular', 'TypeScript', 'SCSS'],
        link: '',
      },
      {
        title: '[Project 2]',
        description: '[What problem does the project solve, and what was the result?]',
        role: '[Your role]',
        stack: ['Celonis', 'PQL'],
        link: '',
      },
      {
        title: '[Project 3]',
        description: '[What problem does the project solve, and what was the result?]',
        role: '[Your role]',
        stack: ['[Technology]'],
        link: '',
      },
    ],
    projectLink: 'View project',
    skills: [
      { name: 'Frontend', items: 'Angular, TypeScript, SCSS' },
      { name: 'Process mining', items: 'Celonis, PQL, SQL' },
      { name: 'Automation', items: 'Celonis Action Flows' },
      { name: 'Languages', items: 'French, English, German (C2), Italian (B2)' },
    ],
    contactText: 'Feel free to send me an email.',
  },
};
