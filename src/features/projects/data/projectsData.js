import portfolioImg from "@/assets/images/projects/portfolio.png";
import watchwiseImg from "@/assets/images/projects/watchwise.png";
import caffeineLogImg from "@/assets/images/projects/caffeinelog.png";
import momentumImg from "@/assets/images/projects/momentum.png";
import webCalculatorImg from "@/assets/images/projects/calculator.png";
import sketchBoardImg from "@/assets/images/projects/sketchboard.png";
import recipeAppImg from "@/assets/images/projects/recipe-app.png";
import synergyTechImg from "@/assets/images/projects/synergytech.png";

export const PROJECTS_DATA = [
  {
    id: 1,
    translationKey: "sketchBoard",
    title: "Sketch Board",
    description:
      "An interactive drawing application built with vanilla JavaScript, demonstrating DOM manipulation, event handling, and dynamic grid rendering.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: sketchBoardImg,
    github: "https://github.com/MedBouali/Etch-a-Sketch",
    demo: "https://medbouali.github.io/Etch-a-Sketch/",
  },
  {
    id: 2,
    translationKey: "webCalculator",
    title: "Web Calculator",
    description:
      "A simple and responsive calculator that performs basic arithmetic operations with a clean user interface.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: webCalculatorImg,
    github: "https://github.com/MedBouali/calculator",
    demo: "https://medbouali.github.io/calculator/",
  },
  {
    id: 3,
    translationKey: "momentum",
    title: "Momentum",
    description:
      "A minimalist todo list app designed to help users stay focused and organized with a clean and distraction-free interface.",
    tech: ["React", "Vite", "HTML5", "CSS3", "JavaScript"],
    image: momentumImg,
    github: "https://github.com/MedBouali/todo-list-react",
    demo: "https://momentum-todo-list.netlify.app/",
  },
  {
    id: 4,
    translationKey: "caffeineLog",
    title: "CaffeineLog",
    description:
      "A simple tracking app to monitor daily caffeine intake and help users stay within healthy limits.",
    tech: ["React", "Vite", "HTML5", "CSS3", "JavaScript", "Firebase"],
    image: caffeineLogImg,
    github: "https://github.com/MedBouali/caffeine-tracker-react",
    demo: "https://caffeinelog.netlify.app/",
  },
  {
    id: 5,
    translationKey: "watchWise",
    title: "WatchWise",
    description:
      "A movie discovery web app that lets users browse, search, and explore films with a clean and responsive interface.",
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript", "Firebase"],
    image: watchwiseImg,
    github: "https://github.com/MedBouali/movie-watchlist-react",
    demo: "https://watchwise-app.netlify.app/",
  },
  {
    id: 6,
    translationKey: "portfolio",
    title: "Portfolio Website",
    description: "Personal portfolio built with React and Tailwind CSS.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Framer Motion",
      "EmailJS",
    ],
    image: portfolioImg,
    github: "https://github.com/MedBouali/react-portfolio",
    demo: "https://mohammedbouali.vercel.app/",
  },
  {
    id: 7,
    translationKey: "synergyTech",
    title: "SynergyTech",
    description: "A technology-focused web project for the SynergyTech brand.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Framer Motion",
      "EmailJS",
    ],
    image: synergyTechImg,
    demo: "https://synergytech-psi.vercel.app/",
  },
  {
    id: 8,
    translationKey: "savorly",
    title: "Savorly",
    description:
      "A recipe discovery app for exploring cuisines, finding meals by category or ingredient, and saving favorite recipes to a personal cookbook.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Auth.js",
      "TheMealDB",
      "MockAPI",
    ],
    image: recipeAppImg,
    github: "https://github.com/MedBouali/recipe-app",
    demo: "https://savorly-recipe-med.vercel.app/",
  },
];
