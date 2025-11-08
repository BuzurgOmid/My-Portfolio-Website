import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Ali Riza",
  lastName: "Buzurg Omid",
  name: `Ali Riza Buzurg Omid`,
  role: "Flutter Developer",
  avatar: "/images/Avatar.jpg",
  email: "Ali.buzurg.omid@gmail.com",
  location: "Europe/Moscow", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Farsi","Russian"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/BuzurgOmid",
  },
  // {
  //   name: "LinkedIn",
  //   icon: "linkedin",
  //   link: "https://www.linkedin.com/company/once-ui/",
  // },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@buzurg__omid",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Crafting seamless experiences with Flutter  where logic meets beauty</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Fluter</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          King 👑
        </Text>
      </Row>
    ),
    href: "https://flutter.dev",
  },
  subline: (
    <>
      Forever curious , building , teaching , and learning with passion 🧑🏻‍💻🌹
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
    display: false,
    link: "#",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I am Ali Riza Buzurg Omid, a 23-years-old Flutter Developer from Afghanistan with a deep passion for 
        computer science , knowledge and wisdom. I thrive in collaboration, enjoy solving challenges and i have a deep interest in exploring different branches of programming.Teaching what i know is one of the most meaningful parts of my journey.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "IOM - International Organization for Migration ",
        timeframe: "07/2023 - 11/2025",
        role: "Moblie / Flutter Development Instructor",
        achievements: [
          <>
            Developed long-term curriculum facilitating progression from beginner to advanced levels in mobile, web, and 
              programming.
          </>,
          <>
            Mentored over 80 students through hands-on development of numerous real-world projects.
          </>,
          <>
            Prepared students for international exams, assessments, and job interviews within IT industry.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          // {
          //   src: "/images/projects/project-01/cover-01.jpg",
          //   alt: "Once UI Project",
          //   width: 16,
          //   height: 9,
          // },
        ],
      },
      {
        company: "Star Educational Center",
        timeframe: "12/2022 - 09/2023",
        role: "Instructor in Mobile Application Development",
        achievements: [
          <>
            Instructed students on Dart and Flutter, emphasizing both theory and practical application development.
          </>,
          <>
            Guided students in advanced mobile application development with focus on Clean Architecture and API 
            integration. 
          </>,
           <>
            Explained state management techniques using Provider, BloC, Riverpod, and other advanced Dart concepts.
          </>,
        ],
        images: [],
      },
      {
        company: "Freelancer.com / UpWork",
        timeframe: "01/2021 - 09/2022",
        role: "Freelance and remote Flutter Developer",
        achievements: [
          <>
            Developed mobile applications for Android and iOS platforms through close client collaboration.
          </>,
          <>
           Coordinated with back-end developers and designers to deliver high-quality solutions.
          </>,
          <>
            Planned, researched, and executed program logic and code testing. 
          </>,
          <>
          Collaborated with cross-functional teams to design and ship new app features under tight deadlines.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          // {
          //   src: "/images/projects/project-01/cover-01.jpg",
          //   alt: "Once UI Project",
          //   width: 16,
          //   height: 9,
          // },
        ],
      },
      {
        company: "Velora / Virginia USA",
        timeframe: "01/2020 - 11/2020",
        role: "Remote Middle Flutter Developer",
        achievements: [
          <>
            Executed comprehensive testing and debugging of mobile applications to rectify issues pre-deployment
          </>,
          <>
            Transformed client specifications into actionable project plans for timely delivery.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Moscow Polytechnic University",
        description: <>Bachelor's student in Information Science, and Computer Engineering.</>,
      },
    ],
  },
  technical: {
    display: false, // set to false to hide this section
    title: "Skills",
    skills: [
      {
        title: "Mobile Development",
        description: (
          <></>
        ),
        tags: [
          {
            name: "Flutter",
            icon: "Flutter",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Next.js",
        description: (
          <>Building next gen apps with Next.js + Once UI + Supabase.</>
        ),
        tags: [
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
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
