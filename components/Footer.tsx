import { profile } from "@/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-wrap flex flex-wrap items-center justify-between gap-3 py-7 text-sm">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js
          and Tailwind CSS.
        </p>
        <a href="#home" className="transition-colors hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
