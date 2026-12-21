import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react"

export const skillCategories = [
  { id: "all", labelKey: "categories.all", icon: Code2 },
  { id: "frontend", labelKey: "categories.frontend", icon: Code2 },
  { id: "backend", labelKey: "categories.backend", icon: Server },
  { id: "database", labelKey: "categories.database", icon: Database },
  { id: "tools", labelKey: "categories.tools", icon: Wrench },
]

export const skills = [
  // Frontend
  { name: "React.js", category: "frontend", color: "#61DAFB" },
  { name: "Angular", category: "frontend", color: "#DD0031" },
  { name: "HTML5", category: "frontend", color: "#E34F26" },
  { name: "CSS3", category: "frontend", color: "#1572B6" },
  { name: "JavaScript", category: "frontend", color: "#F7DF1E" },
  { name: "Bootstrap", category: "frontend", color: "#7952B3" },
  { name: "Tailwind CSS", category: "frontend", color: "#06B6D4" },

  // Backend
  { name: "Node.js", category: "backend", color: "#339933" },
  { name: "Express.js", category: "backend", color: "#FFFFFF" },
  { name: "Symfony", category: "backend", color: "#000000" },
  { name: "PHP", category: "backend", color: "#777BB4" },
  { name: "Spring Boot", category: "backend", color: "#6DB33F" },
  { name: "Java", category: "backend", color: "#007396" },

  // Database
  { name: "MongoDB", category: "database", color: "#47A248" },
  { name: "MySQL", category: "database", color: "#4479A1" },

  // Tools
  { name: "Git", category: "tools", color: "#F05032" },
  { name: "GitHub", category: "tools", color: "#FFFFFF" },
  { name: "Postman", category: "tools", color: "#FF6C37" },
  { name: "Visual Studio Code", category: "tools", color: "#007ACC" },
]