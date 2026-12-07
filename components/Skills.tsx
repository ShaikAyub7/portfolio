import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { skills } from "@/data";

// Brand colours; null means "use the text colour" so black logos stay visible in dark mode.
const icons: Record<string, { Icon: IconType; color: string | null }> = {
  HTML5: { Icon: SiHtml5, color: "#e34f26" },
  CSS3: { Icon: SiCss, color: "#1572b6" },
  JavaScript: { Icon: SiJavascript, color: "#d9b800" },
  TypeScript: { Icon: SiTypescript, color: "#3178c6" },
  "React.js": { Icon: SiReact, color: "#149eca" },
  "Next.js": { Icon: SiNextdotjs, color: null },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06b6d4" },
  Bootstrap: { Icon: SiBootstrap, color: "#7952b3" },
  "REST APIs": { Icon: SiPostman, color: "#ff6c37" },
  Git: { Icon: SiGit, color: "#f05032" },
  GitHub: { Icon: SiGithub, color: null },
  "VS Code": { Icon: VscVscode, color: "#007acc" },
  "Node.js": { Icon: SiNodedotjs, color: "#5fa04e" },
  "Express.js": { Icon: SiExpress, color: null },
  MongoDB: { Icon: SiMongodb, color: "#47a248" },
  MySQL: { Icon: SiMysql, color: "#4479a1" },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="site-wrap content-section" aria-labelledby="skills-title"
    >
      <h2 id="skills-title" className="section-title">Skills & tools<span>.</span></h2>
      <ul className="skill-list">
        {skills.map((name) => {
          const entry = icons[name];
          return (
            <li
              key={name}
              className="skill-item"
            >
              {entry && (
                <entry.Icon
                  aria-hidden="true"
                  className="text-xl"
                  style={entry.color ? { color: entry.color } : undefined}
                />
              )}
              <span className="text-sm font-medium">{name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
