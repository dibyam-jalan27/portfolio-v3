import {
  SiJavascript, SiTypescript, SiPython, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiSpringboot, SiAngular,
  SiDocker, SiKubernetes, SiTerraform, SiSonarqube,
  SiCloudflare, SiPostgresql, SiMongodb, SiRedis,
  SiNginx, SiLinux
} from 'react-icons/si'
import { FaJava, FaAws } from 'react-icons/fa'
import { VscAzure, VscAzureDevops } from 'react-icons/vsc'
import { TbBrandCpp } from 'react-icons/tb'

/* ============================================
   PERSONAL INFO
   ============================================ */
export const personal = {
  name: 'Dibyam Jalan',
  role: 'Full Stack Engineer',
  email: 'dibyam1jalan@gmail.com',
  phone: '+91 9678894337',
  location: 'Hyderabad, India',
  bio: 'I build scalable full-stack applications and cloud infrastructure. Currently at Swiss Re, I work across the stack — from Spring Boot microservices to Azure cloud architecture— shipping code that handles millions of rows and saves thousands in cloud costs.',
  github: 'https://github.com/dibyam-jalan27',
  linkedin: 'https://linkedin.com/in/dibyam-jalan',
  resume: 'https://drive.google.com/file/d/1ICb1RpGMmUbpykJP3LD10QejgrI2GVLM/view?usp=sharing',
}

/* ============================================
   EXPERIENCE
   ============================================ */
export interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  type: string
  current?: boolean
  impact?: string
  highlights: string[]
  tech: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'Swiss Re',
    role: 'Application Engineer 1',
    period: 'Jul 2025 — Present',
    location: 'Hyderabad',
    type: 'Full-time',
    current: true,
    impact: '$1,000+/mo saved',
    highlights: [
      'Led infrastructure optimization — restructured Azure App Service Plans, saving $1,000+/month in cloud costs',
      'Refactored Terraform modules, improving deployment speed by 20%',
      'Implemented Elasticsearch on EKS for a 10M+ row database, reducing search from 20s to 2s',
      'Integrated Azure Spring Apps with managed identity for passwordless access to Key Vault, Service Bus, Blob Storage',
      'Implemented OpenTelemetry for observability, reducing App Insights costs by $200/month',
    ],
    tech: ['Azure', 'Terraform', 'Spring Boot', 'Elasticsearch', 'Docker', 'OpenTelemetry'],
  },
  {
    company: 'Swiss Re',
    role: 'Technology Intern',
    period: 'May 2024 — Jul 2024 · Jan 2025 — Jun 2025',
    location: 'Hyderabad',
    type: 'Internship',
    impact: '40% test coverage',
    highlights: [
      'Built internal budget tracking app with 5+ modules, improving team-level spending visibility',
      'Migrated services to Java 17 — achieved 40% test coverage, mitigated 30%+ vulnerabilities',
      'Designed CI/CD pipelines using Azure DevOps, Terraform, and Docker in sandboxed environments',
    ],
    tech: ['Azure DevOps', 'Java 17', 'Docker', 'Terraform', 'PostgreSQL', 'SonarQube'],
  },
  {
    company: 'AlgoUniversity',
    role: 'Software Development Extern',
    period: 'May 2023 — Jul 2023',
    location: 'Remote',
    type: 'Externship',
    impact: '4,000+ concurrent users',
    highlights: [
      'Architected and deployed microservice application on AWS with Docker — 4,000+ concurrent users, zero downtime',
    ],
    tech: ['AWS', 'Docker', 'Node.js', 'MongoDB'],
  },
]

export const education = {
  degree: 'B.Tech in Electronics & Communication',
  school: 'SVNIT Surat',
  period: '2021 — 2025',
  gpa: '7.63 / 10',
}

/* ============================================
   SKILLS
   ============================================ */
export interface SkillCategory {
  name: string
  items: { name: string; icon: React.ElementType; color: string }[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    items: [
      { name: 'Java', icon: FaJava, color: '#ED8B00' },
      { name: 'C++', icon: TbBrandCpp, color: '#00599C' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
    ],
  },
  {
    name: 'Cloud & Databases',
    items: [
      { name: 'Azure', icon: VscAzure, color: '#0078D4' },
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Redis', icon: SiRedis, color: '#DC382D' },
    ],
  },
  {
    name: 'Web Technologies',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#888888' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#888888' },
    ],
  },
  {
    name: 'DevOps & Tools',
    items: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
      { name: 'Terraform', icon: SiTerraform, color: '#7B42BC' },
      { name: 'Azure DevOps', icon: VscAzureDevops, color: '#0078D4' },
      { name: 'SonarQube', icon: SiSonarqube, color: '#4E9BCD' },
      { name: 'Cloudflare', icon: SiCloudflare, color: '#F38020' },
      { name: 'Nginx', icon: SiNginx, color: '#009639' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
    ],
  },
]

/* ============================================
   PROJECTS
   ============================================ */
export interface Project {
  name: string
  tagline: string
  description: string
  tech: string[]
  github: string
  demo?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'CaseCobra',
    tagline: 'Custom iPhone Case E-commerce',
    description: 'A modern e-commerce platform allowing users to design and order custom iPhone cases. Features real-time image manipulation, drag-and-drop customization, and secure payment processing via Stripe.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'Tailwind'],
    github: 'https://github.com/dibyam-jalan27/CaseCobra',
    demo: 'https://case-cobra-six.vercel.app',
    featured: true,
  },
  {
    name: 'Portfolio v3',
    tagline: 'Interactive Developer Portfolio',
    description: 'My personal portfolio featuring 3D parallax effects, a custom bento grid layout, and a high-performance React architecture. Built with framer-motion for smooth transitions and Tailwind v4 for styling.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/dibyam-jalan27/portfolio-v3',
    demo: 'https://portfolio-v3.vercel.app',
    featured: true,
  },
  {
    name: 'Discord Clone',
    tagline: 'Real-time Messaging Application',
    description: 'End-to-end Discord clone with real-time text, audio, and video calling. Supports server management, channel creation, and role-based permissions using Socket.io and LiveKit.',
    tech: ['Next.js', 'Socket.io', 'LiveKit', 'Prisma', 'MySQL'],
    github: 'https://github.com/dibyam-jalan27/discord-clone',
    featured: true,
  },
  {
    name: 'Online Judge',
    tagline: 'Microservice Code Execution Platform',
    description: 'Architected a scalable code execution engine capable of handling concurrent submissions. Uses Docker sandboxing for security and delivers verdicts in under 2 seconds.',
    tech: ['Node.js', 'Docker', 'AWS', 'Redis', 'Microservices'],
    github: 'https://github.com/dibyam-jalan27/projectAlpha',
  },
  {
    name: 'Mindbend Website',
    tagline: 'High-traffic College Event Platform',
    description: 'Enhanced website to handle 20,000+ visits with seamless UX during peak traffic. Managed 5,000+ registrations using Nginx and AWS for scalable hosting.',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS', 'Nginx'],
    github: 'https://github.com/dibyam-jalan27',
  },
  {
    name: 'Hack-the-Tank',
    tagline: 'Hackathon Winning Project',
    description: 'Award-winning solution developed for the GDSC Hackathon. focused on solving real-world problems through innovative technology solutions.',
    tech: ['React', 'Node.js', 'Firebase'],
    github: 'https://github.com/dibyam-jalan27/Hack-the-tank',
  },
]

/* ============================================
   ACHIEVEMENTS
   ============================================ */
export interface Achievement {
  icon: string
  title: string
  detail: string
}

export const achievements: Achievement[] = [
  { icon: '🏆', title: 'Hack the Tank Winner', detail: 'GDSC, SVNIT hackathon' },
  { icon: '⭐', title: 'CodeChef Top 2.5%', detail: 'Rank 6,008 / 250,000' },
  { icon: '🥉', title: 'ACM Challenge 3rd Place', detail: 'Institute-wide, 2023' },
  { icon: '📊', title: 'LeetCode Top 11%', detail: 'Rank 51K / 483K' },
]
