
import type {
  Skill,
  Project,
  Experience,
} from '../types';

export const skills: Skill[] = [
  {
    name: 'HTML',
    description:
      'Building well-structured and accessible website content.',
    icon: 'fa-brands fa-html5',
    iconColor: 'text-orange-500',
    hoverColor: 'hover:border-orange-400',
  },
  {
    name: 'CSS',
    description:
      'Creating responsive layouts and attractive user interfaces.',
    icon: 'fa-brands fa-css3-alt',
    iconColor: 'text-blue-500',
    hoverColor: 'hover:border-blue-400',
  },
  {
    name: 'Tailwind CSS',
    description:
      'Building modern interfaces with utility-first styling.',
    icon: 'fa-solid fa-wind',
    iconColor: 'text-sky-400',
    hoverColor: 'hover:border-cyan-400',
  },
  {
    name: 'JavaScript',
    description:
      'Adding interactivity and dynamic functionality to websites.',
    icon: 'fa-brands fa-js',
    iconColor: 'text-yellow-400',
    hoverColor: 'hover:border-yellow-400',
  },
  {
    name: 'TypeScript',
    description:
      'Writing safer and more maintainable JavaScript applications.',
    icon: 'fa-solid fa-code',
    iconColor: 'text-blue-400',
    hoverColor: 'hover:border-blue-400',
  },
  {
    name: 'React',
    description:
      'Creating reusable and interactive modern user interfaces.',
    icon: 'fa-brands fa-react',
    iconColor: 'text-cyan-400',
    hoverColor: 'hover:border-cyan-400',
  },
];

export const projects: Project[] = [
  {
    name: 'Todo List App',
    description:
      'A responsive task management application with features for adding, editing, deleting, and completing tasks.',
    image: '/images/todo-app.png',
    technologies: [
      'HTML',
      'Tailwind CSS',
      'JavaScript',
    ],
    liveUrl: '#',
    githubUrl: 'https://yesuf-star.github.io/shiera-m2w3/',
  },
  {
    name: 'Notes App',
    description:
      'A modern notes application for creating, managing, and organizing personal notes with a clean interface.',
    image: '/images/notes-app.png',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
    ],
    liveUrl: 'https://shiera-m4w4.vercel.app',
    githubUrl: '#',
  },
  {
    name: 'Calculator App',
    description:
      'A clean and responsive calculator application designed with an intuitive and easy-to-use interface.',
    image: '/images/calculator.png',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export const experiences: Experience[] = [
  {
    period: '2024 — Present',
    category: 'Academic Journey',
    title: 'Software Engineering Student',
    organization: 'Jimma University',
    points: [
      'Studying software engineering principles and programming concepts.',
      'Developing problem-solving and analytical thinking skills.',
      'Applying technical knowledge through practical programming exercises.',
      'Exploring modern technologies and software development practices.',
    ],
    technologies: [
      'Programming',
      'Problem Solving',
      'Software Engineering',
    ],
  },
  {
    period: 'Ongoing',
    category: 'Practical Development',
    title: 'Frontend Developer',
    organization: 'Independent Projects & Practice',
    points: [
      'Building responsive websites and interactive user interfaces.',
      'Developing reusable components with React.',
      'Using TypeScript to write structured and maintainable code.',
      'Creating practical projects to improve development skills.',
    ],
    technologies: [
      'HTML',
      'Tailwind CSS',
      'JavaScript',
      'TypeScript',
      'React',
    ],
  },
];