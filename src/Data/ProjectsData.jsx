// Data/ProjectsData.js
import img1 from "../assets/project_images/proj1.png";
import img2 from "../assets/project_images/proj2.png";
import img3 from "../assets/project_images/proj3.png";
import img4 from "../assets/project_images/proj4.jpg";
import {
  ShoppingBag,
  Stethoscope,
  ClipboardList,
  Scissors,
} from "lucide-react";

export const projects = [
  {
    id: 1,
    title: "SOLE - Shoe E-Commerce",
    icon: ShoppingBag,
    image: img1,
    description:
      "A modern shoe e-commerce frontend with dynamic product pages, a cart saved in localStorage, a validated contact form and a custom 404 page.",
    tech: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "React Router",
      "React Toastify",
      "localStorage",
    ],
    github: "https://github.com/Anas-syed89/SOLE-ECOMMERCE-DUMMY_WEBSITE",
    // Detail page
    tagline:
      "A responsive shoe store frontend with product pages, cart management and forms.",
    status: "Completed",
    role: "Frontend Developer",
    duration: "—",
    year: "2026",
    type: "Personal Project",
    overview: [
      "SOLE is a modern and responsive shoe e-commerce frontend built with React.js and Tailwind CSS. It focuses on a clean shopping experience with dynamic product pages, cart management, client-side routing and form handling.",
      "I built it to go beyond a static product website and practice how a real React application handles product data, user interactions, cart state, forms, routing and browser storage.",
    ],
    features: [
      "Hero section with Explore More and Watch Video buttons",
      "Product catalog rendered dynamically from product data",
      "Dynamic product detail page based on the URL parameter",
      "Shopping cart with add, remove and quantity controls",
      "Cart saved in localStorage, so it stays after a refresh",
      "Contact form with validation and saved submissions",
      "Toast notifications for instant feedback",
      "Testimonials section and a custom 404 page",
    ],
  },
  {
    id: 2,
    title: "Hospital Management System",
    icon: Stethoscope,
    image: img2,
    description:
      "A hospital system with separate admin and patient portals to manage doctors, patients and appointments, built with PHP and MySQL.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML", "CSS"],
    github: "https://github.com/Anas-syed89/Hospital_Management_System",
    tagline:
      "MediCare: a full stack system for managing hospital doctors, patients and appointments.",
    status: "Completed",
    role: "Full Stack Developer",
    duration: "—",
    year: "2026",
    type: "Personal Project",
    overview: [
      "MediCare is a web-based Hospital Management System with two separate modules: an Admin Panel to manage doctors, patients and appointments, and a Patient Portal where users can browse doctors and book appointments after logging in.",
      "The frontend design was adapted from an existing template. The backend, PHP logic, MySQL database integration, authentication, CRUD operations, session management and JavaScript functionality were implemented by me.",
    ],
    features: [
      "Secure admin login and registration",
      "Admin dashboard to manage the whole system",
      "Add and view doctors, with doctor image upload",
      "Add and view patients and appointments",
      "Patient registration and login",
      "Dynamic doctor cards on the patient portal",
      "Appointment booking with confirmation alerts",
      "Session management and secure logout",
    ],
  },
  {
    id: 3,
    title: "Quiz Management System",
    icon: ClipboardList,
    image: img3,
    description:
      "A C# Windows Forms desktop app where teachers create subject quizzes and students attempt them, with data stored in text files.",
    tech: ["C#", "Windows Forms", ".NET Framework", "OOP", "File Handling"],
    github: "https://github.com/Anas-syed89/QUIZ_MANAGEMENT_SYSTEM",
    tagline:
      "A desktop quiz app with separate teacher and student roles, built for my OOP course.",
    status: "Completed",
    role: "Team Member",
    duration: "—",
    year: "2026",
    type: "University Team Project",
    overview: [
      "The Quiz Management System is a GUI-based desktop application built with C# Windows Forms for the Object-Oriented Programming course in the 2nd semester at Sir Syed University of Engineering & Technology (SSUET).",
      "It has two roles, teacher and student. Instead of a database, all data (accounts, questions, quiz information and results) is stored in text files using C# file handling. It was a group project where each member worked on design, implementation, testing and documentation.",
    ],
    features: [
      "Sign up and login with role-based authentication",
      "Teachers can create quizzes with questions and multiple-choice options",
      "Correct answer can be set for every question",
      "Quizzes organized by subject: Mathematics, Science and English",
      "Students can select a subject and attempt a quiz",
      "Score shown after the quiz is submitted",
      "All data stored in .txt files through file handling",
    ],
  },
  {
    id: 4,
    title: "Urban Gents Salon",
    icon: Scissors,
    image: img4,
    description:
      "A responsive salon website built with HTML5, pure CSS3 and JavaScript, without any framework.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github:
      "https://github.com/Anas-syed89/FRONT-END_PROJECT-URBAN-GENTS-SALON",
    tagline:
      "A responsive frontend website for a gents salon, built with pure HTML, CSS and JavaScript.",
    status: "Completed",
    role: "Frontend Developer",
    duration: "—",
    year: "2026",
    type: "Personal Project",
    overview: [
      "Urban Gents Salon is a front-end project: a responsive salon website built using HTML5, CSS3 (pure CSS, no framework) and JavaScript.",
      "I built it to practice the fundamentals of web development, from page structure and styling to responsive layouts and JavaScript behaviour.",
    ],
    features: [
      "Fully responsive layout for mobile, tablet and desktop",
      "Styled with pure CSS, without any CSS framework",
      "JavaScript used for interactive behaviour",
      "Organized folders for CSS, JS and Images",
    ],
  },
];
