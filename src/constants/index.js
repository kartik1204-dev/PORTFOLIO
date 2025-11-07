import Friday from "../assets/projects/Friday.jpg";
import CHATS from "../assets/projects/CHATS.png";
import Gemini from "../assets/projects/Gemini.png";
import image from "../assets/projects/image.png";
import blog from "../assets/projects/blog.png";
export const HERO_CONTENT = `

I am an enthusiastic aspiring full stack developer with a strong interest in building robust and scalable web applications. Through my academic projects and self-learning, I have developed skills in front-end technologies like React , as well as back-end technologies like Node.js,Express.js and MongoDB. My goal is to leverage my foundational knowledge and passion for technology to contribute to innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile aspiring full stack developer with a passion for creating efficient and user-friendly web applications. Through my projects and self-learning, I have worked with technologies like React, Express.js, Node.js, TailwindCss, and MongoDB. My journey in web development started with a curiosity for how things work, and it has grown into a drive to learn and take on new challenges. I enjoy working in teams and solving complex problems to create high-quality solutions. Outside of coding, I like staying active and exploring new technologies.`;

export const PROJECTS = [
  {
    title: "Ai summarized blog website",
    image: blog,
    description:
"A full-stack MERN blog platform that uses AI to instantly generate clear and concise summaries of user-written posts. Built with React, Node.js, Express, and MongoDB, the platform delivers a smooth writing and reading experience while AI enhances content understanding with fast, accurate summaries.",    technologies: [
      "ReactJS",
      "Express",
      "Redux",
      "Node.js",
      "MongoDB",
      "TailwindCSS",
    ],
    link: "https://idyllic-mousse-bbbd11.netlify.app/",
  },
  {
    title: "Friday",
    image: Friday,
    description:
    "A full-stack MERN social media management tool developed with React, Vite, Tailwind, Node.js, Express, and MongoDB. It allows users to create, schedule, and manage posts through a fast, responsive interface. The app uses Redux for efficient state handling and integrates third-party APIs for seamless multi-platform scheduling.",   
     technologies: [
      "Vite",
     "ReactJS",
      "Express",
      "Redux",
      "Node.js",
      "MongoDB",
    ],
    link: "https://unique-pothos-fad573.netlify.app/",
  },
  {
    title: "Chit-Chats",
    image: CHATS,
    description:
"A real-time chat app built with React, Node.js, Express, and Socket.io. It delivers instant messaging, live updates, and a smooth WhatsApp-like experience using WebSockets for fast, seamless communication.",
    technologies: [
      "React",
      "websocket",
      "Node.js",
      "Express",
      "Socket.io"
      ,],
    link: "https://chit-chatss.netlify.app/",
  },
  {
    title: "Gemini AI Bot",
    image: Gemini,
    description:
      "A simple AI chatbot built with React, Vite, and the Gemini API. It provides quick, intelligent responses through a clean interface and showcases basic conversational AI features",
    technologies: ["HTML", "CSS", "Javascript", "Vite", "React"],
    link: "https://geminiibot.netlify.app/",
  },
  {
    title: "Portfolio Website",
    image: image,
    description:
      "A personal portfolio website showcasing projects, skills, and contact information.",
    technologies: ["React", "TailwindCSS", "Material UI", "Tailwind"],
    link: "https://rohitcodes.me/",
  },
 
];

export const CONTACT = {
  address: "Gurgaon , Haryana ",
  phoneNo: "+91 8920807626 ",
  email: "kartik807626@gmail.com",
};
