import type { ImageMetadata } from "astro";
import MESAMobilePost from "../assets/images/projects/mesamobile-post.webp";
import MESAMobileProfile from "../assets/images/projects/mesamobile-profile.webp";
import PriusClusterImage from "../assets/images/projects/priuscluster.webp";
import CalPolyShield from "../assets/svgs/cal-poly-shield.svg";
import COCMark from "../assets/svgs/coc-mark.svg";
import Hack4ImpactLogo from "../assets/images/icons/hack4impact.png";
import HackMESALogo from "../assets/images/hackmesa.png";
import MESALogo from "../assets/images/icons/mesalogo.png";

export type Logo = {
  src: ImageMetadata;
  class?: string; // tile background / padding tweaks
};

export type TimelineEntry = {
  term: string;
  classes?: string[];
  milestones?: string[];
};

type Education = {
  school: string;
  logo: Logo;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  classes: string[];
  clubs?: string[];
  awards?: string[];
  activities?: string[];
  timeline?: TimelineEntry[];
};

export const education: Education[] = [
  {
    school: "Cal Poly, San Luis Obispo",
    logo: { src: CalPolyShield, class: "bg-[#154734] p-1.5" },
    degree: "B.S. Computer Science",
    location: "San Luis Obispo, CA",
    startDate: "2026",
    endDate: "Present",
    classes: ["Databases", "System Software Mechanics"],
    timeline: [
      {
        term: "Fall 2026",
        classes: [
          "Introduction to Databases",
          "Engineering Statistics",
          "System Software Mechanics",
        ],
        milestones: ["Joined hack4impact Software Engineering Position", "Joined Mustang Media Group Digital Team"],
      },
    ],
  },
  {
    school: "College of the Canyons",
    logo: { src: COCMark, class: "p-1" },
    degree: "A.S. Computer Science, A.S. Mathematics, A.S. Physics",
    location: "Santa Clarita, CA",
    startDate: "2023",
    endDate: "2026",
    classes: [
      "Data Structures",
      "C and C++ Programming",
      "Java",
      "Calculus",
      "Vector Calculus",
      "Linear Algebra and Differential Equations",
      "Electricity and Magnetism Physics",
      "Modern Physics (Quantum and Relativity)"
    ],
    clubs: ["COC Tech Club", "MESA", "MESA Skills Lab", "Active Minds"],
    awards: ["3.65 GPA", "Phi Theta Kappa", "NSLS"],

    timeline: [
      {
        term: "Spring 2026",
        classes: ["C++ Programming", "Data Structures II"],
        milestones: ["Graduated Honors from College of the Canyons"],
      },
      {
        term: "Fall 2025",
        classes: [
          "Quantum Mechanics and Relativity",
          "Differential Equations",
          "C Programming",
        ],
        milestones: [
          "Joined COC Speech Team as a Persuasive Speaker",
          "Began as President of COC Tech Club",
        ],
      },
      {
        term: "Spring 2025",
        classes: [
          "Calculus III",

          "Electricity and Magnetism",
          "Linear Algebra",
        ],
        milestones: ["Presented at COC Science Fair"],
      },
      {
        term: "Fall 2024",
        classes: ["Calculus II", "Physics I", "Discrete Mathematics"],
        milestones: ["Became Lead Web Developer for COC Tech Club"],
      },
      {
        term: "Spring 2024",
        classes: ["Data Structures", "Communications", "Critical Thinking"],
        milestones: [
          "Started internship at College of the Canyons MESA as a Software Engineer",
          "Started development on MESAConnect and MESAMobile",
          "Became the Computer Science Lead for MESA Skills Lab",
        ],
      },
      {
        term: "Fall 2023",
        classes: ["Intro to Java", "Calculus I", "Computer Architecture"],
        milestones: ["Joined MESA", "Started independent study on React"],
      },
    ],
  },
];

type Work = {
  company: string;
  logo: Logo;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string[];
  technologies_used?: string[];
};

export const work: Work[] = [
  {
    company: "Hack4Impact Cal Poly",
    logo: { src: Hack4ImpactLogo },
    role: "Software Engineer",
    location: "San Luis Obispo, California",
    startDate: "October 2026",
    endDate: "Present",
    details: [
      "Currently building for We Are Atascadero Pride",
      "Offered after Bootcamp Project Placed Top 5",
    ],
    technologies_used: ["React", "NextJS", "MongoDB"]
  },
  {
    company: "HACKMESA",
    logo: { src: HackMESALogo, class: "p-0.5" },
    role: "Lead Backend Engineer + Announcer",
    location: "Los Angeles City College, Los Angeles, California",
    startDate: "December 2025",
    endDate: "April 2026",
    details: [
      "Lead Backend Engineer for HACKMESA 2.0, an MLH-affiliated hackathon hosted by Los Angeles City College drawing 35 teams and 100+ participants from 20+ community colleges across California.",
      "Sponsors including Riot Games, Hologram, Pure Buttons and more.",
      "Sole COC representative on the engineering team, built and maintained backend systems supporting registration, the participant portal, and event logistics.",
      "Served as event announcer for opening and closing ceremonies.",
    ],
    technologies_used: ["NestJS", "Node.js", "React", "Supabase"],
  },
  {
    company: "MESA",
    logo: { src: MESALogo },
    role: "Software Engineering Intern",
    location: "College of the Canyons, Valencia, California",
    startDate: "January 2024",
    endDate: "June 2026",
    details: [
      "Developer of MESA College Website.",
      "Lead Developer and Creator for Various Projects (MESAConnect, MESAMobile, MESAKiosk)",
    ],
    technologies_used: [
      "Next.js",
      "React Native",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Git",
    ],
  },
  {
    company: "MESA",
    logo: { src: MESALogo },
    role: "Computer Science Lead, MESA Skills Lab",
    location: "College of the Canyons, Valencia, California",
    startDate: "March 2024",
    endDate: "March 2026",
    details: ["Tutor for Calculus, Physics, and Computer Science."],
    technologies_used: ["Java", "JavaScript", "Unity", "C#", "SolidWorks"],
  },
];

export type Tech =
  | "React"
  | "React Native"
  | "Next.js"
  | "TypeScript"
  | "Tailwind CSS"
  | "CSS"
  | "Framer Motion"
  | "Supabase"
  | "Expo"
  | "Tauri"
  | "Rust"
  | "Python"
  | "FastAPI"
  | "C++"
  | "Qt"
  | "Raspberry Pi"
  | "Bluetooth"
  | "npm";

export type ProjectLink = {
  label: string;
  href: string;
  icon: "globe" | "github" | "git-branch" | "book" | "apple" | "npm";
  variant?: "primary" | "secondary" | "outline"; // defaults to secondary
  color?: string; // background class for primary links
};

export type ProjectVisual =
  | { type: "video"; src: string; label: string }
  | { type: "images"; images: { src: ImageMetadata; alt: string }[] }
  | { type: "code"; lang: string; code: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  description: string;
  visual: ProjectVisual;
  tech: Tech[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "risebyday",
    name: "RiseByDay",
    tagline: "Task Planner",
    year: "2026",
    description:
      "A sleek, modern task creation app built for students, by students.",
    visual: {
      type: "video",
      src: "/videos/RiseByDayCalendar.mp4",
      label: "RiseByDay calendar view",
    },
    tech: [
      "React",
      "Framer Motion",
      "Supabase",
      "Tauri",
      "Rust",
      "Python",
      "FastAPI",
    ],
    links: [
      {
        label: "Website",
        href: "https://risebyday.com",
        icon: "globe",
        variant: "primary",
        color: "bg-blue-500",
      },
      {
        label: "GitHub",
        href: "https://github.com/joshrashtian/risebyday",
        icon: "github",
      },
    ],
  },
  {
    slug: "priuscluster",
    name: "PriusCluster",
    tagline: "Digital Instrument Cluster",
    year: "2026",
    description:
      "A custom cluster for my Prius. Reads live speed, gear and battery data straight off the CAN bus, and shows what's playing on my iPhone over Bluetooth.",
    visual: {
      type: "images",
      images: [
        {
          src: PriusClusterImage,
          alt: "PriusCluster dashboard showing speed and now playing",
        },
      ],
    },
    tech: ["C++", "Qt", "Raspberry Pi", "Bluetooth"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/joshrashtian/PrimeCluster",
        icon: "github",
      },
    ],
  },
  {
    slug: "mesaconnect",
    name: "MESAConnect",
    tagline: "Social Platform",
    year: "2024",
    description:
      "Social media platform for College of the Canyons MESA students.",
    visual: {
      type: "video",
      src: "/videos/MESAConnectOverview.mp4",
      label: "MESAConnect transfer pathway",
    },
    tech: [
      "React",
      "Next.js",
      "Supabase",
      "Tailwind CSS",
      "TypeScript",
      "Framer Motion",
      "CSS",
    ],
    links: [
      {
        label: "Visit",
        href: "https://mesaconnect.io",
        icon: "globe",
        variant: "primary",
        color: "bg-orange-500",
      },
      {
        label: "Source",
        href: "https://github.com/joshrashtian/mesaconnect2.0",
        icon: "git-branch",
      },
      {
        label: "Case Study",
        href: "/projects/mesaconnect",
        icon: "book",
        variant: "outline",
      },
    ],
  },
  {
    slug: "mesamobile",
    name: "MESAMobile",
    tagline: "iOS App",
    year: "2025",
    description:
      "Your MESA experience on the go. Stay connected to your college from your phone.",
    visual: {
      type: "images",
      images: [
        { src: MESAMobileProfile, alt: "MESAMobile profile screen" },
        { src: MESAMobilePost, alt: "MESAMobile admission post" },
      ],
    },
    tech: ["Expo", "React Native", "Supabase", "TypeScript"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/mesamobile/id6504261825",
        icon: "apple",
      },
    ],
  },
  {
    slug: "hevy-javascript",
    name: "hevy-javascript",
    tagline: "npm Package",
    year: "2026",
    description:
      "An unofficial TypeScript client and React bindings for the Hevy workout API.",
    visual: {
      type: "code",
      lang: "ts",
      code: `$ npm install hevy-javascript

import { createHevyClient } from "hevy-javascript";

const hevy = createHevyClient({ apiKey });
const count = await hevy.getTotalWorkouts();`,
    },
    tech: ["TypeScript", "React", "npm"],
    links: [
      {
        label: "npm",
        href: "https://www.npmjs.com/package/hevy-javascript",
        icon: "npm",
        variant: "primary",
        color: "bg-[#cb3837]",
      },
      {
        label: "GitHub",
        href: "https://github.com/joshrashtian/hevy-javascript-api",
        icon: "github",
      },
    ],
  },
];
