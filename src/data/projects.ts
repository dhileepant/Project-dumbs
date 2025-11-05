import { Project } from "../types/Project";

export const projects: Project[] = [
  {
    id: "1",
    title: "Todo List Application",
    shortDescription: "A simple todo list app with CRUD operations",
    description:
      "Create a todo list application with features like adding, editing, deleting, and marking tasks as complete. Include local storage for data persistence.",
    difficulty: "Easy",
    tags: ["React", "LocalStorage", "CRUD"],
    techStack: ["React", "CSS", "LocalStorage"],
    demoUrl: "https://example-todo-app.com",
    sourceUrl: "https://github.com/example/todo-app",
  },
  {
    id: "2",
    title: "Weather Dashboard",
    shortDescription: "Weather app using OpenWeather API",
    description:
      "Build a weather dashboard that shows current weather and 5-day forecast for any city. Integrate with OpenWeather API and add features like unit conversion.",
    difficulty: "Medium",
    tags: ["API", "Weather", "Dashboard"],
    techStack: ["React", "API Integration", "Chart.js"],
    demoUrl: "https://weather-dashboard-example.com",
  },
  {
    id: "3",
    title: "AI-Powered Image Recognition App",
    shortDescription: "Complex image recognition using machine learning",
    description:
      "Create an application that can recognize objects in uploaded images using TensorFlow.js or a similar ML library. Include features like multiple model support and confidence scores.",
    difficulty: "Hard",
    tags: ["AI", "Machine Learning", "Image Processing"],
    techStack: ["React", "TensorFlow.js", "WebGL"],
    imageUrl: "/images/ai-project-preview.jpg",
  },
  // Add more projects as needed
];
