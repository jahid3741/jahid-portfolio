import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Jahidul",
  lastName: "Islam",
  name: "MD Jahidul Islam",
  role: "EEE Student & MERN Stack Developer",
  avatar: "/images/avatar.jpg",
  email: "mdjahid39142@gmail.com",
  location: "Asia/Dhaka",
  languages: ["Bangla", "English"],
  locale: "en",
};
const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/jahid3741",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/md-jahidul-islam-3741-",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/mdjahidulislam3741/",
    essential: false,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: (
    <>
      Building Digital Solutions
      <br />
      Through Engineering & Software
    </>
  ),
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I'm Jahidul, a final semester Electrical & Electronic Engineering student
      at Daffodil International University and a MERN Stack Developer passionate
      about building modern web applications and solving real-world problems
      through technology.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I am a final semester Electrical & Electronic Engineering student at
        Daffodil International University with experience in full-stack web
        development. I specialize in React, Next.js, Node.js, Express.js,
        MongoDB, Firebase, and Tailwind CSS. My interests include software
        engineering, renewable energy, power systems, and intelligent technology
        solutions.
      </>
    ),
  },
  work: {
    display: true,
    title: "Leadership & Experience",
    experiences: [
      {
        company: "SkillUp Club, DIU",
        timeframe: "2025 - Present",
        role: "Marketing Secretary",
        achievements: [
          <>
            Planned and executed marketing campaigns, event promotions, and
            student engagement activities.
          </>,
          <>
            Coordinated workshops, networking events, and branding initiatives
            to increase student participation.
          </>,
        ],
        images: [],
      },
      {
        company: "DIU Film Society",
        timeframe: "2024 - Present",
        role: "Media Secretary",
        achievements: [
          <>
            Managed media content, event coverage, and promotional campaigns
            across social media platforms.
          </>,
          <>
            Collaborated with creative teams to produce engaging visual content
            and strengthen community outreach.
          </>,
        ],
        images: [],
      },
      {
        company: "Volunteer & Event Management",
        timeframe: "2023 - Present",
        role: "Volunteer",
        achievements: [
          <>
            Participated in university and corporate events, contributing to
            event coordination, communication, and teamwork.
          </>,
          <>
            Developed leadership, problem-solving, and organizational skills
            through active volunteer engagement.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Daffodil International University",
        description: (
          <>
            Bachelor of Science in Electrical & Electronic Engineering (EEE).
            Final Semester Student.
          </>
        ),
      },
      {
        name: "Programming Hero",
        description: (
          <>
            Completed MERN Stack Web Development training with hands-on
            experience in React, Node.js, Express.js, MongoDB, Firebase, and
            Tailwind CSS.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Frontend Development",
        description: (
          <>
            Building responsive and modern web applications using React,
            Next.js, JavaScript, TypeScript, Tailwind CSS, DaisyUI, and Framer
            Motion.
          </>
        ),
        tags: [
          { name: "React" },
          { name: "Next.js" },
          { name: "JavaScript" },
          { name: "TypeScript" },
          { name: "Tailwind CSS" },
        ],
        images: [],
      },
      {
        title: "Backend Development",
        description: (
          <>
            Creating REST APIs, authentication systems, and database-driven
            applications using Node.js, Express.js, MongoDB, Firebase, and JWT.
          </>
        ),
        tags: [
          { name: "Node.js" },
          { name: "Express.js" },
          { name: "MongoDB" },
          { name: "Firebase" },
          { name: "JWT" },
        ],
        images: [],
      },
      {
        title: "Engineering & Research",
        description: (
          <>
            Electrical & Electronic Engineering student with interests in power
            systems, renewable energy, automation, embedded systems, and
            research.
          </>
        ),
        tags: [
          { name: "EEE" },
          { name: "Research" },
          { name: "Problem Solving" },
          { name: "Leadership" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
