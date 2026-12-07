"use client";

import { useState } from "react";
import { SiJavascript, SiReact } from "react-icons/si";
import { projects } from "@/data";
import { analyzeText } from "@/utils/analyze-text.mjs";

const sampleText =
  "Good interfaces make the next step clear. Start with a readable layout, give each action a clear label, and show people what happened after they use it.";

const filters = [
  { label: "All", technology: "" },
  { label: "JavaScript", technology: "JavaScript" },
  { label: "React", technology: "React.js" },
] as const;

function TextAnalyzer() {
  const [text, setText] = useState(sampleText);
  const { words, characters, readingSeconds } = analyzeText(text);
  const readingTime = readingSeconds >= 60
    ? `${Math.floor(readingSeconds / 60)}m ${readingSeconds % 60}s`
    : `${readingSeconds}s`;

  return (
    <article className="demo-card">
      <header className="demo-header">
        <p className="eyebrow"><SiJavascript aria-hidden="true" /> JavaScript</p>
        <h3>Reading time calculator</h3>
        <p>Type or paste text to see the word count and estimated reading time.</p>
      </header>
      <div className="demo-body">
        <label htmlFor="reading-text">Your text</label>
        <textarea
          id="reading-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={4}
          maxLength={5000}
        />
        <dl className="demo-stats">
          <div><dt>Words</dt><dd>{words}</dd></div>
          <div><dt>Characters</dt><dd>{characters}</dd></div>
          <div><dt>Reading time</dt><dd>{readingTime}</dd></div>
        </dl>
        <button type="button" className="demo-button self-start" onClick={() => setText(sampleText)}>
          Reset example
        </button>
      </div>
    </article>
  );
}

function ProjectExplorer() {
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState<(typeof filters)[number]["technology"]>("");
  const search = query.trim().toLowerCase();
  const matches = projects.filter((project) => {
    const searchableText = [project.name, ...project.stack].join(" ").toLowerCase();
    return (!technology || project.stack.includes(technology)) && searchableText.includes(search);
  });

  return (
    <article className="demo-card">
      <header className="demo-header">
        <p className="eyebrow"><SiReact aria-hidden="true" /> React</p>
        <h3>Project explorer</h3>
        <p>Search by project or technology and narrow results with a filter.</p>
      </header>
      <div className="demo-body">
        <label htmlFor="project-search">Search projects</label>
        <input
          id="project-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try Gemini or weather"
        />
        <div className="demo-filters" role="group" aria-label="Filter by technology">
          {filters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              className="demo-button"
              aria-pressed={technology === filter.technology}
              onClick={() => setTechnology(filter.technology)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <p role="status" className="demo-result-count">
          {matches.length === 0 ? "No matching projects." : `${matches.length} ${matches.length === 1 ? "project" : "projects"} found`}
        </p>
        <ul className="demo-results">
          {matches.map((project) => (
            <li key={project.id}>
              <a href={`#project-${project.id}`}>{project.name}</a>
              <span>{project.stack[0]}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Showcase() {
  return (
    <section id="showcase" className="site-wrap content-section" aria-labelledby="showcase-title">
      <h2 id="showcase-title" className="section-title">Interactive demos<span>.</span></h2>
      <div className="demo-grid">
        <TextAnalyzer />
        <ProjectExplorer />
      </div>
    </section>
  );
}
