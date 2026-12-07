import { LuGraduationCap } from "react-icons/lu";
import { education, profile } from "@/data";

export default function About() {
  return (
    <section id="about" className="site-wrap content-section about-grid" aria-labelledby="about-title">
      <div>
        <h2 id="about-title" className="section-title">About me<span>.</span></h2>
        <div className="about-copy">
          <p>
            I&rsquo;m {profile.name}, a computer science student in Hyderabad. I
            like working where an interface meets real data, from loading and
            empty states to forms that explain how to fix an error.
          </p>
          <p>
            Outside of college, I build projects with live APIs and experiment
            with what runs directly in the browser. I&rsquo;m looking for a
            frontend role or internship where I can keep building and learning.
          </p>
        </div>
      </div>
      <div className="education-card">
        <h3><LuGraduationCap aria-hidden="true" /> Education</h3>
        <ul>
          {education.map((item) => (
            <li key={item.school}>
              <p className="education-years">{item.years}</p>
              <p className="font-semibold">{item.school}</p>
              <p className="text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
