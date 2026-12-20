import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaBrain,
  FaServer,
  FaRobot,
  FaDatabase,
  FaChartBar,
  FaChartLine,
  FaChartPie,
  FaFileExcel,
  FaCalculator,
  FaNetworkWired,
  FaLanguage,
  FaBroom,
  FaCogs,
  FaMicrochip,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiFastapi,
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiGooglecolab,
  SiVite,
  SiMysql,
  SiPostgresql,
  SiJupyter,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

// ================================
// SKILL CATEGORIES
// ================================

export const categories = [
  "All",
  "Frontend",
  "Backend",
  "AI & ML",
  "Data Science",
  "Data Analytics",
  "Database",
  "Tools",
];

// ================================
// SKILLS DATA
// ================================

export const skills = [

  // ==============================
  // FRONTEND DEVELOPMENT
  // ==============================

  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
    category: "Frontend",
  },

  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
    category: "Frontend",
  },

  {
    name: "JavaScript",
    icon: FaJs,
    color: "#EAB308",
    category: "Frontend",
  },

  {
    name: "React.js",
    icon: FaReact,
    color: "#06B6D4",
    category: "Frontend",
  },

  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
    category: "Frontend",
  },

  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    category: "Frontend",
  },

  // ==============================
  // BACKEND DEVELOPMENT
  // ==============================

  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#339933",
    category: "Backend",
  },

  {
    name: "Express.js",
    icon: SiExpress,
    color: "#94A3B8",
    category: "Backend",
  },

  {
    name: "FastAPI",
    icon: SiFastapi,
    color: "#009688",
    category: "Backend",
  },

  {
    name: "REST API",
    icon: FaServer,
    color: "#8B5CF6",
    category: "Backend",
  },

  // ==============================
  // ARTIFICIAL INTELLIGENCE & ML
  // ==============================

  {
    name: "Artificial Intelligence",
    icon: FaRobot,
    color: "#A855F7",
    category: "AI & ML",
  },

  {
    name: "Machine Learning",
    icon: FaBrain,
    color: "#EC4899",
    category: "AI & ML",
  },

  {
    name: "Deep Learning",
    icon: FaNetworkWired,
    color: "#8B5CF6",
    category: "AI & ML",
  },

  {
    name: "Neural Networks",
    icon: FaMicrochip,
    color: "#6366F1",
    category: "AI & ML",
  },

  {
    name: "NLP",
    icon: FaLanguage,
    color: "#14B8A6",
    category: "AI & ML",
  },

  {
    name: "Generative AI",
    icon: FaRobot,
    color: "#D946EF",
    category: "AI & ML",
  },

  {
    name: "TensorFlow",
    icon: SiTensorflow,
    color: "#FF6F00",
    category: "AI & ML",
  },

  {
    name: "Sentence Transformers",
    icon: FaBrain,
    color: "#F59E0B",
    category: "AI & ML",
  },

  // ==============================
  // DATA SCIENCE
  // ==============================

  {
    name: "Python",
    icon: FaPython,
    color: "#3776AB",
    category: "Data Science",
  },

  {
    name: "NumPy",
    icon: SiNumpy,
    color: "#4DABCF",
    category: "Data Science",
  },

  {
    name: "Pandas",
    icon: SiPandas,
    color: "#A855F7",
    category: "Data Science",
  },

  {
    name: "Scikit-learn",
    icon: SiScikitlearn,
    color: "#F7931E",
    category: "Data Science",
  },

  {
    name: "Statistics",
    icon: FaCalculator,
    color: "#06B6D4",
    category: "Data Science",
  },

  {
    name: "Feature Engineering",
    icon: FaCogs,
    color: "#F97316",
    category: "Data Science",
  },

  {
    name: "Data Preprocessing",
    icon: FaDatabase,
    color: "#10B981",
    category: "Data Science",
  },

  {
    name: "Predictive Modeling",
    icon: FaChartLine,
    color: "#6366F1",
    category: "Data Science",
  },

  // ==============================
  // DATA ANALYTICS
  // ==============================

  {
    name: "Microsoft Excel",
    icon: FaFileExcel,
    color: "#16A34A",
    category: "Data Analytics",
  },

  {
    name: "SQL",
    icon: FaDatabase,
    color: "#3B82F6",
    category: "Data Analytics",
  },

  {
    name: "Power BI",
    icon: FaChartBar,
    color: "#EAB308",
    category: "Data Analytics",
  },

  {
    name: "Tableau",
    icon: FaChartPie,
    color: "#F97316",
    category: "Data Analytics",
  },

  {
    name: "Matplotlib",
    icon: FaChartLine,
    color: "#0EA5E9",
    category: "Data Analytics",
  },

  {
    name: "Seaborn",
    icon: FaChartBar,
    color: "#8B5CF6",
    category: "Data Analytics",
  },

  {
    name: "Data Cleaning",
    icon: FaBroom,
    color: "#10B981",
    category: "Data Analytics",
  },

  {
    name: "Data Visualization",
    icon: FaChartPie,
    color: "#EC4899",
    category: "Data Analytics",
  },

  {
    name: "Exploratory Data Analysis",
    icon: FaChartLine,
    color: "#06B6D4",
    category: "Data Analytics",
  },

  {
    name: "Dashboard Development",
    icon: FaChartBar,
    color: "#F59E0B",
    category: "Data Analytics",
  },

  // ==============================
  // DATABASE
  // ==============================

  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    category: "Database",
  },

  {
    name: "MySQL",
    icon: SiMysql,
    color: "#00758F",
    category: "Database",
  },

  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#4169E1",
    category: "Database",
  },

  // ==============================
  // DEVELOPMENT TOOLS
  // ==============================

  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
    category: "Tools",
  },

  {
    name: "GitHub",
    icon: FaGithub,
    color: "#94A3B8",
    category: "Tools",
  },

  {
    name: "VS Code",
    icon: VscVscode,
    color: "#007ACC",
    category: "Tools",
  },

  {
    name: "Google Colab",
    icon: SiGooglecolab,
    color: "#F9AB00",
    category: "Tools",
  },

  {
    name: "Jupyter Notebook",
    icon: SiJupyter,
    color: "#F37626",
    category: "Tools",
  },

  {
    name: "Vite",
    icon: SiVite,
    color: "#A855F7",
    category: "Tools",
  },

];