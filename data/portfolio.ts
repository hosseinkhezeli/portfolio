import { Project, Experience, Skill, PersonalInfo, Education, Certification } from '@/types/portfolio';
import KaizenImage from '../app/assets/kaizen.svg'
import KenarDivarImage from '../app/assets/kenar-divar.svg'
import KarbozakkImage from '../app/assets/karbozakk.svg'
import AudiomImage from '../app/assets/audiom.svg'
export const projects: Project[] = [
  {
    slug: 'kaizen',
    title: 'Kaizen',
    summary:
      'A kanban-style task management web application that enables users to create, edit, and organize tasks easily. It features an intuitive interface with drag-and-drop functionality for seamless project management.',
    role: 'Frontend Developer',
    tech: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    year: 2024,
    links: { live: 'https://kaizzen.vercel.app/' },
    images: [{url:KaizenImage,alt:'Kaizen'}],
  },
    {
    slug: 'win98-portfolio',
    title: 'Win98 Portfolio',
    summary:
      'Prototype of my resume but in style of Microsoft Windows98.',
    role: 'Frontend Developer',
    tech: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    year: 2025,
    links: { live: 'https://hosseinkhezeli-win98.vercel.app/' },
    images: [],
  },
  {
    slug: 'audiom',
    title: 'Audiom',
    summary:
      'Revamped the legacy project codebase, implemented SSR, optimized performance, and significantly improved its Lighthouse score.',
    role: 'Frontend Developer',
    tech: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'AntD',
      'Redux',
      'React Hook Form',
      'Tanstack',
    ],
    year: 2025,
    links: { live: 'https://audiom.zarebin.ir/' },
  
     images: [{url:AudiomImage,alt:'Audiom'}],
  },
  {
    slug: 'daroo-resan',
    title: 'Daroo Resan',
    summary:
      'Developed application panels, boosting performance and improving the user experience.',
    role: 'Frontend Developer',
    tech: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    year: 2025,
    links: {},
  images: [],
  },
  {
    slug: 'adilar-addon',
    title: 'Adilar\'s Addon (Kenar-e Divar)',
    summary:
      'Led development of the Adilar\'s Addon for Kenar-e Divar, delivering innovative frontend solutions.',
    role: 'React Developer',
    tech: [
      'React',
      'TypeScript',
      'Next.js',
      'MUI',
      'Redux',
      'React Hook Form',
      'Tanstack',
      'SignalR',
    ],
    year: 2024,
    links: { live: 'https://divar.ir/kenar/' },
  images: [{url:KenarDivarImage,alt:'Kenar-e -Divar'}],
  },
  {
    slug: 'karbo-zakk',
    title: 'Karbo-zakk',
    summary:
      'Built a resource management system and a Strapi-powered landing page with 80% content customization.',
    role: 'React Developer',
    tech: ['React', 'TypeScript', 'Next.js', 'Strapi'],
    year: 2024,
    links: { live: 'https://carbo-zakk.ru/' },
  images: [{url:KarbozakkImage,alt:'Karbozakk'}],
  },
];

export const experience: Experience[] = [
  {
    company: 'MCI Neo',
    role: 'Front-end Developer',
    start: 'Jan 2025',
    bullets: [
      'Revamped the legacy "Audiom" project with SSR and major performance improvements.',
      'Developed app panels for "Daroo Resan," boosting performance and user experience.',
    ],
  },
  {
    company: 'iDeep',
    role: 'React Developer',
    start: 'Apr 2023',
    end: 'Jan 2025',
    bullets: [
      'Led a team to develop the "Adilar\'s Addon" for "Kenar-e Divar."',
      'Built "Karbo-zakk," a resource management system and Strapi-powered landing page.',
    ],
  },
  {
    company: 'SayaVesal-e Ofogh',
    role: 'Production Manager',
    start: 'Jun 2021',
    end: 'May 2023',
    bullets: [
      'Managed remote workforce during COVID-19, reducing costs.',
      'Coordinated workflows between artists, songwriters, and sound engineers.',
      'Trained and mentored 250 interns in singing and studio recording.',
    ],
  },
  {
    company: 'Mehromah Publishing',
    role: 'Website Support Specialist',
    start: 'Jun 2016',
    end: 'Jun 2017',
    bullets: [
      'Developed new web pages using HTML, CSS, and JavaScript to enhance site functionality.',
    ],
  },
];

export const skills: Skill[] = [
  {
    name: 'JavaScript',
    level: 92,
    category: 'Frontend',
    image: { url: '/assets/images/java-script.svg', alt: 'JavaScript Icon' },
  },
  {
    name: 'TypeScript',
    level: 90,
    category: 'Frontend',
    image: { url: '/assets/images/type-script.svg', alt: 'TypeScript Icon' },
  },
  {
    name: 'React.js',
    level: 90,
    category: 'Frontend',
    image: { url: '/assets/images/react.png', alt: 'React.js Icon' },
  },
  {
    name: 'Next.js',
    level: 90,
    category: 'Frontend',
    image: { url: '/assets/images/next.svg', alt: 'Next.js Icon' },
  },
  {
    name: 'Tailwind CSS',
    level: 85,
    category: 'Frontend',
    image: { url: '/assets/images/tailwind.svg', alt: 'Tailwind CSS Icon' },
  },
  {
    name: 'Redux',
    level: 85,
    category: 'Frontend',
    image: { url: '/assets/images/redux.svg', alt: 'Redux Icon' },
  },
  {
    name: 'Zustand',
    level: 80,
    category: 'Frontend',
    image: { url: '/assets/images/zustand.svg', alt: 'Zustand Icon' },
  },
  {
    name: 'Tanstack Query',
    level: 80,
    category: 'Frontend',
    image: { url: '/assets/images/tanstack.png', alt: 'Tanstack Query Icon' },
  },
  {
    name: 'React Hook Form',
    level: 80,
    category: 'Frontend',
    image: { url: '/assets/images/rhf.svg', alt: 'React Hook Form Icon' },
  },
  {
    name: 'MUI',
    level: 85,
    category: 'Frontend',
    image: { url: '/assets/images/mui.svg', alt: 'MUI Icon' },
  },
  {
    name: 'Vue.js',
    level: 65,
    category: 'Frontend',
    image: { url: '/assets/images/vue.svg', alt: 'Vue.js Icon' },
  },
  {
    name: 'Nuxt.js',
    level: 60,
    category: 'Frontend',
    image: { url: '/assets/images/nuxt.svg', alt: 'Nuxt.js Icon' },
  },
  {
    name: 'Storybook',
    level: 75,
    category: 'Tooling',
    image: { url: '/assets/images/storybook.svg', alt: 'Storybook Icon' },
  },
  {
    name: 'Git',
    level: 85,
    category: 'Tooling',
    image: { url: '/assets/images/git.svg', alt: 'Git Icon' },
  },
  {
    name: 'Node.js',
    level: 75,
    category: 'Backend',
    image: { url: '/assets/images/node.png', alt: 'Node.js Icon' },
  },
  {
    name: 'MongoDB',
    level: 50,
    category: 'Backend',
    image: { url: '/assets/images/mongo.png', alt: 'MongoDB Icon' },
  },
  {
    name: 'Python',
    level: 40,
    category: 'Backend',
    image: { url: '/assets/images/python.svg', alt: 'Python Icon' },
  },
  {
    name: 'Java',
    level: 45,
    category: 'Backend',
    image: { url: '/assets/images/java.svg', alt: 'Java Icon' },
  },
  {
    name: 'Spring boot_Java',
    level: 45,
    category: 'Backend',
    image: {
      url: '/assets/images/spring-boot.svg',
      alt: 'Spring boots_Java Icon',
    },
  },
];

export const personalInfo: PersonalInfo = {
  name: 'Hossein Khezeli',
  title: 'Front-end Developer',
  tagline: 'Problem solver with a passion for science, art, and technology.',
  bio: 'Front End Developer, geek, and fast learner with hands-on experience creating engaging, user-friendly web applications while continuously improving skills as a software engineer.',
  location: 'Iran',
  email: 'hosseinkhezli73@gmail.com',
  phone: '+98 991 267 6508',
  website: 'https://hosseinkhezeli.vercel.app',
  github: 'https://github.com/hosseinkhezeli',
  linkedin: 'https://www.linkedin.com/in/hossein-khezeli-5282a5267/',
  resumeUrl: '/assets/pdf/H.khezeli_resume_Jul_10_2025.pdf',
};

export const education: Education[] = [
  {
    institution: 'Associate in Software Engineering',
    degree: 'Associate Degree',
    year: '2012 – 2014',
    gpa: ''
  },
];

export const certifications: Certification[] = [
  {
    name: 'Advanced Front-end Development Bootcamp',
    issuer: 'DIGINEXT',
    year: '2024',
  },
  {
    name: 'Basic React',
    issuer: 'Coursera',
    year: '2023',
  },
];