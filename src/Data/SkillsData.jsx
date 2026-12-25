import { Monitor, Layers, Database, Terminal } from "lucide-react";

export const skillCategories = [
  {
    id: 1,
    title: "Frontend",
    icon: <Monitor size={22} />,
    skills: [{ name: "HTML" }, { name: "CSS" }, { name: "JavaScript" }],
  },
  {
    id: 2,
    title: "Frameworks & Libraries",
    icon: <Layers size={22} />,
    skills: [
      { name: "Bootstrap" },
      { name: "Tailwind CSS" },
      { name: "React JS", learning: true },
    ],
  },
  {
    id: 3,
    title: "Backend & Database",
    icon: <Database size={22} />,
    skills: [{ name: "PHP" }, { name: "MySQL" }],
  },
  {
    id: 4,
    title: "Programming",
    icon: <Terminal size={22} />,
    skills: [{ name: "C++" }, { name: "C#" }, { name: "Windows Forms (GUI)" }],
  },
];
