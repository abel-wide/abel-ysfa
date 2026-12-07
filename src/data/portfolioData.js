// ============================================================
//  ⭐ ይህን ፋይል ብቻ ቀይር — የአንተን መረጃ እዚህ አስገባ
//  ሁሉም ገጹ ላይ በራሱ ይታያል።
// ============================================================
import schoolProjectImg from '../assets/iscms1.png'; 
import ecommerceImg from '../assets/iscmss.png';
export const personalInfo = {
  name: "Abel Yesfa",
  title: "Full Stack & App Developer",
  tagline: "Building modern digital experiences with React & Flutter.",
  about:
    "I am a 4th-year Computer Science student passionate about building responsive web and mobile applications. and. I juiner website developer in designing and building responsive web applications continuous learning. Skilled in a strong drive for problem-solving and innovative thinking. A collaborative team player with a keen eye for detail. Proven track record in full-stack development using MERN stack and mobile development.",
  email: "abelyesfa5@gmail.com",
  phone: "+251-920-809-9106",            // ← ስልክህን አስገባ
  location: "Ethiopia",                 // ← አድራሻህን አስገባ
  resumeUrl: "#",                       // ← CV ካለህ ሊንክ
  social: {
    github: "https://github.com/abel-wide", 
    linkedin: "https://www.linkedin.com/in/abel-yesfa-0314bata/",
  },
};

// ============================================================
//  🛠 ክህሎቶች (Skills)
// ============================================================
export const skills = {
  languagesAndFrameworks: [
    "React",
    "Flutter",
    "JavaScript",
    "Dart",
    "Node.js",
    "Tailwind CSS",
    "Express.js",
    "Next.js",
    "Nestjs",

    // ← ተጨማሪ ክህሎቶችህን እዚህ ጨምር
  ],
  databaseAndBackend: [
    "MariaDB",
    "MongoDB",
    "REST APIs",
    "postgreSQL",
    "mysql"
    // ← የኋላ ክህሎቶችህን እዚህ አስገባ (ለምሳሌ "Firebase", "Node.js")
  ],
  toolsAndDevOps: [
    "Git",
    "GitHub",
    "VS Code",
    "Linux",
    "Web & Mobile Design",
    // ← ተጨማሪ መሳሪያዎች
  ],
  softSkills: [
    "Problem Solving",
    "Team Collaboration",
    "Communication",
    "Sociability",
    "Analytical Thinking",
    // ← ተጨማሪ
  ],
};

// ============================================================
//  💼 የስራ ልምድ (Experience)
// ============================================================
export const experience = [
  {
    role: "Bsc Graduation Project",
    company: "Wachemo University Community Excellency School Management System",
    period: "2026",
    description: "Developed a web-based platform and Android App for managing courses with secure authentication, course enrollment, and user profile management.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB"],
    image: schoolProjectImg,
  },
  {
    role: "Full Stack Developer Intern",
    company: "Diga Technology Solutions",
    period: "January 2025 - February 2026",
    description: "Developed a web-based platform for managing courses with secure authentication, course enrollment, and user profile management.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB"],
    image: ecommerceImg,
  },
  
  // ተጨማሪ ልምድ ካለህ ከዚህ በታች ጨምር
];
// ============================================================
//  🚀 ፕሮጀክቶች (Projects)
// ============================================================
export const projects = [
  {
    title: "E-Commerce Platform",
    subtitle: "Full Stack Developer",
    year: "2024",
    description: "Architected a scalable e-commerce solution featuring secure payment integration and a responsive React/Tailwind admin dashboard.",
    tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "#",
  },

   {
    title: "ISCMSS",
    company: "Wachemo University Community Excellency School Management System",
    period: "2026",
    description: "Developed a web-based platform and Android App for managing courses with secure authentication, course enrollment, and user profile management.",
    tags: ["Next.js 16(React 19)", "TypeScript", "Tailwind CSS", "Nestjs", "postgreSQL"],
  },

    {
    title: "ISCMSS",
    company: "Wachemo University Community Excellency School Management System",
    period: "2026",
    description: "Developed a web-based platform and Android App for managing courses with secure authentication, course enrollment, and user profile management.",
    tags: ["Next.js 16(React 19)", "TypeScript", "Tailwind CSS", "Nestjs", "postgreSQL"],
  },

  // ተጨማሪ ፕሮጀክት ካለህ ከዚህ በታች ጨምር
];

// ============================================================
//  🎓 ትምህርት (Education)
// ============================================================
export const education = [
  {
    school: "Wachemo University",           
    degree: "Bachelor of Computer Science",
    period: "2023-2026",               
    details: [
      "CGPA: in progress (4th year)",
      "Thesis: Integrated School Community Management System",
      "Core Coursework: Java script, Computer maintenance and Repair, Mobile Application Development, System Development."
    ],
  },
  {
    school: "Dinkula Secondary and Preparatory", 
    degree: "Secondary School Education",
    period: "2019 - 2022",
    details: [
      "Strong academic foundation in sciences."
    ],
  }
];

// ============================================================
//  🏅 ምስክርነቶች (Recommendations / Certifications)
// ============================================================
export const recommendations = [
  // {
  //   quote: "Commendable work and dedication.",
  //   author: "Dr. Name",
  //   role: "Lecturer, University",
  // },
];

export const certifications = [
  // {
  //   title: "Certificate Name",
  //   issuer: "Issuing Organization",
  //   date: "Month Year",
  // },
];