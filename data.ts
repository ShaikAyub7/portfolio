// Everything you'd normally edit lives here: copy, links and project details.

export const profile = {
  name: "Shaik Ayub",
  role: "Frontend developer",
  location: "Hyderabad, India",
  email: "skayub929@gmail.com",
  github: "https://github.com/ShaikAyub7",
  githubHandle: "ShaikAyub7",
  linkedin: "https://www.linkedin.com/in/shaik-ayub7",
  linkedinHandle: "shaik-ayub7",
  resume: "/resume.pdf",
};

export const education = [
  {
    school: "Shadan College of Engineering & Technology",
    detail: "B.Tech in Computer Science",
    years: "2023 – 2027",
  },
  {
    school: "Ushodaya Junior College",
    detail: "Intermediate, Board of Intermediate Education, Telangana",
    years: "2021 – 2023",
  },
];

export const tabs = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "showcase", label: "Demos" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Bootstrap",
  "REST APIs",
  "Git",
  "GitHub",
  "VS Code",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
];

export type Project = {
  id: number;
  name: string;
  summary: string;
  image: string;
  width: number;
  height: number;
  stack: string[];
  live: string;
  liveLabel: string;
  github: string;
  proof?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Tab Time Tracker",
    summary:
      "A browser extension that tracks how long you spend on each website, with daily breakdowns, custom time limits and notifications. Your data stays in your browser, so nothing is sent to a server.",
    image: "/extension2.png",
    width: 1703,
    height: 650,
    stack: ["JavaScript", "HTML", "CSS", "Browser extension APIs"],
    live: "https://microsoftedge.microsoft.com/addons/detail/tab-time-tracker/aoecofhfffbfnkekppdgicmnfjmfdmoe",
    liveLabel: "View on Edge Add-ons",
    github: "https://github.com/ShaikAyub7/Chrome-Extension",
    proof: "Published on Edge Add-ons, 80+ weekly users",
  },
  {
    id: 2,
    name: "GPT Genius",
    summary:
      "An AI chat app built with React and the Google Gemini API. It handles prompts, renders replies as they arrive, and shows clear loading and error states.",
    image: "/gptgenius.png",
    width: 1895,
    height: 816,
    stack: ["React.js", "Gemini API"],
    live: "https://gpt-genius-hazel.vercel.app/",
    liveLabel: "Open live site",
    github: "https://github.com/ShaikAyub7/GPTGenius",
  },
  {
    id: 3,
    name: "Cloud Link",
    summary:
      "A weather app showing live temperature, humidity, wind speed and conditions for the city you search. It validates input, explains errors, and adapts from phone to desktop.",
    image: "/cloudlink.png",
    width: 1854,
    height: 889,
    stack: ["React.js", "Weather API"],
    live: "https://weather--app-1.vercel.app/",
    liveLabel: "Open live site",
    github: "https://github.com/ShaikAyub7/Weather-Api",
  },
];
