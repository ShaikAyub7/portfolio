import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data";
import ContactForm from "@/components/ContactForm";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: FaEnvelope,
  },
  {
    label: "GitHub",
    value: profile.githubHandle,
    href: profile.github,
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinHandle,
    href: profile.linkedin,
    Icon: FaLinkedin,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="site-wrap content-section" aria-labelledby="contact-title"
    >
      <div className="contact-panel">
        <div>
          <h2 id="contact-title" className="section-title">Get in touch<span>.</span></h2>
          <p className="section-intro max-w-sm">
            Hiring for a frontend role or internship, or want to build
            something together? Send a message and I&rsquo;ll reply by email.
          </p>

          <ul className="contact-links">
            {links.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex items-center gap-4 py-3 hover:underline"
                >
                  <Icon aria-hidden="true" className="text-xl" />
                  <span>
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
