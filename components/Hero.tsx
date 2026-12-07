import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { LuDownload, LuMapPin } from "react-icons/lu";
import { profile } from "@/data";
import portrait from "@/public/profile.png";

export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="site-wrap hero"
        aria-labelledby="hero-title"
      >
        <div className="hero-copy">
          <p className="eyebrow hero-location">
            <LuMapPin aria-hidden="true" /> {profile.location}
          </p>
          <h1 id="hero-title" className="hero-title">
            <span>{profile.name.split(" ")[0]}</span>{" "}
            <span>{profile.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">
            I build responsive web apps and browser tools with JavaScript,
            React, and Next.js.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="site-button site-button-primary">
              View projects
            </a>
            <a
              href={profile.resume}
              download="Shaik_Ayub_Resume.pdf"
              className="site-button"
            >
              <LuDownload aria-hidden="true" /> Resume
            </a>
          </div>
        </div>

        <div className="profile-card">
          <div className="portrait-frame">
            <Image
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              fill
              preload
              sizes="(min-width: 900px) 370px, (min-width: 720px) 40vw, (min-width: 450px) 340px, 90vw"
              className="object-cover object-top"
            />
          </div>
          <div className="portrait-caption">
            <span className="availability">
              <span aria-hidden="true" /> Open to work
            </span>
            <div className="portrait-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <FaGithub aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <FaLinkedin aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="stack-band">
        <ul className="site-wrap" aria-label="Featured technologies">
          {["JavaScript", "React.js", "Next.js", "TypeScript"].map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
