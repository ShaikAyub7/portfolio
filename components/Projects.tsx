import Image from "next/image";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data";

export default function Projects() {
  return (
    <section id="projects" className="site-wrap content-section" aria-labelledby="projects-title">
      <h2 id="projects-title" className="section-title">Selected projects<span>.</span></h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.id} id={`project-${project.id}`} className="project-card">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name}: ${project.liveLabel}`}
              className="project-image"
            >
              <Image
                src={project.image}
                alt={`Screenshot of ${project.name}`}
                width={project.width}
                height={project.height}
                sizes="(min-width: 1180px) 360px, (min-width: 950px) 31vw, (min-width: 650px) 45vw, 92vw"
              />
            </a>
            <div className="project-body">
              <h3>{project.name}</h3>
              {project.proof && <p className="project-proof">{project.proof}</p>}
              <p className="project-summary">{project.summary}</p>
              <ul className="project-tags" aria-label="Technologies">
                {project.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noopener noreferrer">{project.liveLabel}</a>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" /> Source code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
