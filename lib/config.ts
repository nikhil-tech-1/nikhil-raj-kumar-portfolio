export type SkillStatus = "Learning" | "Practicing" | "Familiar";

export interface SkillItem {
  name: string;
  status: SkillStatus;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "electric" | "neon" | "cyan";
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  liveUrl: string; // Leave empty "" if not yet deployed
  repoUrl: string; // Leave empty "" if not yet published
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  image: string;
  credentialUrl: string;
}

/**
 * CENTRAL EDITABLE PORTFOLIO CONFIGURATION
 * Update optional fields (email, social URLs, resumeUrl, profileImage, certificates, project URLs)
 * here without touching any UI components.
 */
export const portfolioConfig = {
  personal: {
    firstName: "NIKHIL",
    lastName: "RAJ KUMAR",
    fullName: "Nikhil Raj Kumar",
    profession: "Aspiring Software Developer | Creative Developer",
    roles: [
      "Creative Developer",
      "Software Engineering Enthusiast",
      "Cloud Computing Explorer",
      "Future Full Stack Developer",
    ],
    heroDescription:
      "I build modern digital experiences by combining technology, creativity and innovative ideas.",
    location: "India",
    // Set to a local image path in /public/images/ or hosted URL when ready; null renders clean monogram avatar
    profileImage: null as string | null,
    // Set to "/resume.pdf" or external URL when ready; null triggers resume configuration notice
    resumeUrl: null as string | null,
    interests: [
      "Web Development",
      "Software Engineering",
      "Cloud Computing",
      "UI/UX Design",
      "Artificial Intelligence",
      "Creative Technology",
    ],
  },

  education: {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science Engineering",
    college: "Vivekananda Global University (VGU)",
    semester: "3rd Semester",
    location: "India",
    focusAreas: [
      "Programming in C, Java & Python",
      "Data Structures & Algorithms",
      "Object-Oriented Programming & DBMS",
      "Cloud Computing on Google Cloud Platform",
    ],
  },

  // Real GitHub username authenticated for this owner; edit other social/contact fields when available
  social: {
    githubUsername: "nikhil-tech-1",
    githubUrl: "https://github.com/nikhil-tech-1",
    linkedinUrl: "", // Editable: add your LinkedIn profile URL
    instagramUrl: "", // Editable: add your Instagram profile URL
    email: "", // Editable: add your contact email address
  },

  // Configure Formspree endpoint (e.g. "https://formspree.io/f/your_id") or leave empty
  contact: {
    formspreeEndpoint: "",
  },

  mechanicalBackground: {
    title: "Mechanical Diploma Background",
    note: "Prior industrial diploma experience kept distinct from software engineering:",
    roles: [
      { area: "Quality", duration: "3 Years", detail: "Inspection standards, precision verification, and quality discipline." },
      { area: "Production", duration: "2 Years", detail: "Process execution, operational consistency, and workflow coordination." },
      { area: "Standard Room", duration: "1 Year", detail: "Calibration accuracy, measurement standards, and documentation." },
    ],
  },

  learningJourney: [
    {
      phase: "01",
      title: "Programming Fundamentals",
      status: "Core Foundation",
      description:
        "Building strong logical problem-solving foundations with C, Java, and learning Python syntax and scripting.",
    },
    {
      phase: "02",
      title: "Data Structures and Algorithms",
      status: "Practicing",
      description:
        "Understanding arrays, linked lists, stacks, queues, trees, searching, sorting, and algorithmic thinking.",
    },
    {
      phase: "03",
      title: "Web Development",
      status: "Building Projects",
      description:
        "Crafting responsive interfaces with HTML, CSS, JavaScript, React, Next.js, and modern UI/UX animations.",
    },
    {
      phase: "04",
      title: "Google Cloud Computing",
      status: "Exploring",
      description:
        "Working with Compute Engine, Cloud Storage, BigQuery, Cloud Functions, Firestore, and Google Cloud Console.",
    },
    {
      phase: "05",
      title: "Practical Project Development",
      status: "Active",
      description:
        "Turning ideas into real-world applications including Campus Lost & Found, Smart Farming concepts, and Creative Web apps.",
    },
  ],

  skillCategories: [
    {
      id: "programming",
      title: "Programming",
      subtitle: "Core languages & logic building",
      accent: "electric",
      skills: [
        { name: "C", status: "Familiar", detail: "Memory fundamentals, pointers, and structured programming" },
        { name: "Java", status: "Practicing", detail: "OOP principles, classes, collections, and problem solving" },
        { name: "Python", status: "Learning", detail: "Syntax fundamentals, scripting, and foundational automation" },
      ],
    },
    {
      id: "web",
      title: "Web Development",
      subtitle: "Modern interactive interfaces",
      accent: "cyan",
      skills: [
        { name: "HTML", status: "Familiar", detail: "Semantic markup, accessibility, and SEO structure" },
        { name: "CSS", status: "Familiar", detail: "Modern layouts, Flexbox, Grid, animations, and Tailwind" },
        { name: "JavaScript", status: "Practicing", detail: "DOM manipulation, async logic, and interactive UIs" },
        { name: "Responsive Web Design", status: "Familiar", detail: "Mobile-first fluid layouts across viewports" },
      ],
    },
    {
      id: "cs",
      title: "Computer Science",
      subtitle: "Academic & engineering core",
      accent: "neon",
      skills: [
        { name: "Data Structures", status: "Practicing", detail: "Linear & hierarchical data organization" },
        { name: "Algorithms", status: "Practicing", detail: "Sorting, searching, recursion, and complexity analysis" },
        { name: "OOP Concepts", status: "Familiar", detail: "Encapsulation, inheritance, polymorphism, abstraction" },
        { name: "DBMS", status: "Learning", detail: "Relational modeling, SQL queries, and normalization" },
      ],
    },
    {
      id: "cloud",
      title: "Cloud Computing",
      subtitle: "Google Cloud Platform ecosystem",
      accent: "electric",
      skills: [
        { name: "Google Cloud Platform", status: "Learning", detail: "Cloud infrastructure & console workflows" },
        { name: "Compute Engine", status: "Learning", detail: "Virtual machine instances & server provisioning" },
        { name: "Cloud Storage", status: "Learning", detail: "Object buckets & static/media asset storage" },
        { name: "BigQuery", status: "Learning", detail: "Serverless analytical SQL data warehousing" },
        { name: "Cloud Functions", status: "Learning", detail: "Event-driven serverless compute triggers" },
        { name: "Firestore", status: "Learning", detail: "NoSQL cloud document database modeling" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Workflow",
      subtitle: "Version control & developer tooling",
      accent: "cyan",
      skills: [
        { name: "Git", status: "Familiar", detail: "Branching, commits, and local version control" },
        { name: "GitHub", status: "Familiar", detail: "Remote repositories, collaboration, and code hosting" },
        { name: "VS Code", status: "Familiar", detail: "Primary IDE with extensions & debugging workflow" },
        { name: "Google Cloud Console", status: "Learning", detail: "Managing GCP services, IAM, and cloud resources" },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "lost-and-found",
      number: "01",
      title: "College Lost & Found Website",
      category: "Web Platform",
      description:
        "A digital platform designed to help students report, search and recover lost belongings within a college campus.",
      highlights: [
        "Email-based login",
        "Lost item reporting",
        "Found item reporting",
        "Item categories",
        "Search and filtering",
        "User-friendly dashboard",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Dashboard UI", "Campus Utility"],
      image: "/images/project-lost-found.svg",
      liveUrl: "",
      repoUrl: "",
    },
    {
      id: "smart-farming",
      number: "02",
      title: "Integrated Smart Farming",
      category: "AgriTech Concept",
      description:
        "An integrated farming concept combining poultry, fish farming, vegetables and mushroom cultivation.",
      highlights: [
        "Integrated farming concept",
        "Water recycling",
        "Automation possibilities",
        "Sustainable agriculture",
        "Budget and profit planning",
      ],
      tags: ["Smart Agriculture", "Water Recycling", "Automation", "Resource Planning"],
      image: "/images/project-smart-farming.svg",
      liveUrl: "",
      repoUrl: "",
    },
    {
      id: "google-cloud",
      number: "03",
      title: "Google Cloud Computing",
      category: "Cloud Infrastructure",
      description:
        "Practical exploration of cloud computing services and infrastructure using Google Cloud Platform.",
      highlights: [
        "Compute Engine VM management",
        "Cloud Storage bucket architecture",
        "BigQuery data analysis",
        "Cloud Functions & Firestore",
        "App Engine deployment exploration",
      ],
      tags: ["Compute Engine", "Cloud Storage", "BigQuery", "Cloud Functions", "Firestore", "App Engine"],
      image: "/images/project-gcp.svg",
      liveUrl: "",
      repoUrl: "",
    },
    {
      id: "photography-portfolio",
      number: "04",
      title: "Creative Photography Portfolio",
      category: "Visual Storytelling",
      description:
        "A creative photography portfolio showcasing campus photography, composition and visual storytelling.",
      highlights: [
        "Campus photography showcase",
        "Visual composition & framing",
        "Responsive gallery layout",
        "Story-driven visual curation",
      ],
      tags: ["UI/UX Design", "Responsive Gallery", "Composition", "Visual Storytelling"],
      image: "/images/project-photography.svg",
      liveUrl: "",
      repoUrl: "",
    },
  ] satisfies ProjectItem[],

  /**
   * CERTIFICATES GALLERY
   * Only add real certificates you have earned here.
   * Empty array displays an honest "Ready for Verified Certificates" configuration card.
   */
  certificates: [] as CertificateItem[],
};

