import {
  FaBrain,
  FaGraduationCap,
  FaPlane,
  FaFingerprint,
} from "react-icons/fa";

export const projectCategories = [
  "All",
  "Web Development",
  "AI & ML",
  "Data Science",
  "Data Analytics",
];

export const projects = [

  // Project 1

  {
    id: 1,

    title: "AI Resume Screening System",

    subtitle: "Intake",

    categories: [
      "AI & ML",
      "Web Development",
    ],

    description:
      "A recruitment application that compares resumes with job descriptions and ranks candidates based on relevant skills and experience.",

    details:
      "This application helps recruiters manage job openings, upload resumes and compare candidate profiles. It uses TF-IDF and cosine similarity to measure text matching, along with skill and experience matching. The public demo uses fictional candidate data.",

    image: "/images/resume-project.webp",

    icon: FaBrain,

    gradient: "from-purple-600 to-blue-600",

    technologies: [
      "Python",
      "FastAPI",
      "MongoDB",
      "NLP",
      "TF-IDF",
      "JWT",
    ],

    features: [
      "Resume parsing",
      "Job description matching",
      "Candidate ranking",
      "Recruiter dashboard",
      "Authentication system",
    ],

    github:
      "https://github.com/prince9939367489/resume-screening-system",

    demo:
      "https://prince-intake-resume-demo.princekumar120207.chatgpt.site",
  },

  // Project 2

  {
    id: 2,

    title: "E-Content Learning Platform",

    subtitle: "LearnSpace",

    categories: [
      "Web Development",
    ],

    description:
      "A full-stack education platform where students can explore courses, create accounts and enroll in learning programs.",

    details:
      "This platform provides a course catalogue, learner registration, authentication, course enrollment and feedback management. It uses React with TypeScript on the frontend and Node.js, Express and MongoDB on the backend. The public demo simulates account actions in the browser.",

    image: "/images/learning-project.webp",

    icon: FaGraduationCap,

    gradient: "from-cyan-500 to-blue-600",

    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],

    features: [
      "Student registration",
      "Course enrollment",
      "JWT authentication",
      "Course catalogue",
      "Ratings and feedback",
    ],

    github:
      "https://github.com/prince9939367489/E-content-Learing",

    demo:
      "https://prince-learnspace-demo.princekumar120207.chatgpt.site",
  },

  // Project 3

  {
    id: 3,

    title: "Travel Website",

    subtitle: "Wayfinder",

    categories: [
      "Web Development",
    ],

    description:
      "A responsive travel website that helps visitors discover destinations and explore different travel experiences.",

    details:
      "Wayfinder showcases three destinations including Santorini, Kyoto and Banff. It focuses on responsive layouts, accessible navigation and a clean user experience using HTML and CSS.",

    image: "/images/travel-project.webp",

    icon: FaPlane,

    gradient: "from-emerald-500 to-cyan-600",

    technologies: [
      "HTML5",
      "CSS3",
      "Flexbox",
      "CSS Grid",
      "Responsive Design",
    ],

    features: [
      "Destination cards",
      "Responsive layouts",
      "Travel inspiration",
      "Accessible navigation",
      "Mobile-friendly design",
    ],

    github:
      "https://github.com/prince9939367489/Travelwebsite",

    demo:
      "https://wayfinder-travel-showcase.princekumar120207.chatgpt.site",
  },

  // Project 4

  {
    id: 4,

    title: "Biometric Template Benchmark",

    subtitle: "Machine Learning Research",

    categories: [
      "AI & ML",
      "Data Science",
      "Data Analytics",
    ],

    description:
      "A machine learning research project comparing biometric feature transformations and classification performance.",

    details:
      "This research prototype uses EfficientNetB0 for feature extraction from eye images. It compares different biometric transformations and machine learning classifiers using accuracy, precision, recall and F1-score.",

    image: "/images/biometric-project.webp",

    icon: FaFingerprint,

    gradient: "from-orange-500 to-rose-600",

    technologies: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "EfficientNetB0",
      "Google Colab",
    ],

    features: [
      "Image feature extraction",
      "Data preprocessing",
      "Classification models",
      "Performance comparison",
      "Accuracy and F1-score analysis",
    ],

    github:
      "https://github.com/prince9939367489/Diffusion-Model-Based-Cancelable-Biometric-Templates",

    demo:
      "https://prince-biometric-research.princekumar120207.chatgpt.site",
  },

];