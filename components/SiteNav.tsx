"use client";

import { useEffect, useState } from "react";
import { LuCodeXml } from "react-icons/lu";
import { profile, tabs } from "@/data";

export default function SiteNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = tabs
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    function updateActive() {
      const activationLine = window.innerHeight * 0.35;
      const visible = sections.findLast(
        (section) => section.getBoundingClientRect().top <= activationLine,
      );
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      setActive(atBottom ? "contact" : (visible?.id ?? "home"));
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="site-wrap header-inner" aria-label="Sections">
        <a
          href="#home"
          className="site-brand"
          aria-label={`${profile.name}, home`}
        >
          <span className="brand-mark">
            <LuCodeXml aria-hidden="true" />
          </span>
          <span>{profile.name}</span>
        </a>
        <div className="nav-links">
          {tabs.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
        <a
          href={profile.resume}
          className="header-resume"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
