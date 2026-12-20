import {
  Globe,
  Code2,
  BrainCircuit,
  Database,
  ChartColumn,
  ChartPie,
  Bot,
  Bug,
} from "lucide-react";

export const services = [

  // Website Development

  {
    id: 1,

    title: "Website Development",

    icon: Globe,

    price: 3999,

    color: "#06B6D4",

    description:
      "Modern and responsive websites for businesses, professionals and educational institutions.",

    features: [
      "Responsive website design",
      "Mobile-friendly layout",
      "Contact section",
      "WhatsApp integration",
      "Basic SEO setup",
    ],
  },

  // MERN Stack Development

  {
    id: 2,

    title: "MERN Stack Development",

    icon: Code2,

    price: 9999,

    color: "#8B5CF6",

    description:
      "Full-stack web applications with interactive user interfaces, backend APIs and database integration.",

    features: [
      "React.js frontend",
      "Node.js and Express backend",
      "MongoDB integration",
      "User authentication",
      "REST API development",
    ],
  },

  // AI and Machine Learning

  {
    id: 3,

    title: "AI & Machine Learning",

    icon: BrainCircuit,

    price: 4999,

    color: "#EC4899",

    description:
      "Machine learning prototypes and AI applications designed around your specific data and requirements.",

    features: [
      "Data preprocessing",
      "Model development",
      "Classification and regression",
      "Model evaluation",
      "Prediction prototypes",
    ],
  },

  // Data Science

  {
    id: 4,

    title: "Data Science",

    icon: Database,

    price: 3999,

    color: "#10B981",

    description:
      "Explore datasets, identify patterns and develop predictive models using Python and data science tools.",

    features: [
      "Dataset preparation",
      "Exploratory data analysis",
      "Feature engineering",
      "Statistical analysis",
      "Predictive modeling",
    ],
  },

  // Data Analysis

  {
    id: 5,

    title: "Data Analysis",

    icon: ChartColumn,

    price: 1999,

    color: "#F97316",

    description:
      "Turn raw business data into clear reports, useful visualizations and actionable insights.",

    features: [
      "Excel data analysis",
      "Data cleaning",
      "SQL queries",
      "Charts and visualizations",
      "Business reports",
    ],
  },

  // Power BI

  {
    id: 6,

    title: "Power BI Dashboard",

    icon: ChartPie,

    price: 2999,

    color: "#EAB308",

    description:
      "Interactive dashboards to monitor sales, revenue, customer activity and business performance.",

    features: [
      "Interactive dashboards",
      "Data transformation",
      "Sales performance reports",
      "KPI visualization",
      "Custom filters",
    ],
  },

  // Python Automation

  {
    id: 7,

    title: "Python Automation",

    icon: Bot,

    price: 1499,

    color: "#3B82F6",

    description:
      "Automate repetitive computer tasks and simplify everyday workflows using custom Python scripts.",

    features: [
      "Excel automation",
      "File management",
      "CSV processing",
      "Report generation",
      "Custom Python scripts",
    ],
  },

  // Bug Fixing

  {
    id: 8,

    title: "Website Bug Fixing",

    icon: Bug,

    price: 499,

    color: "#EF4444",

    description:
      "Identify and fix website errors, responsive layout problems and frontend functionality issues.",

    features: [
      "HTML and CSS fixes",
      "JavaScript debugging",
      "React component fixes",
      "Responsive design fixes",
      "Browser compatibility checks",
    ],
  },

];