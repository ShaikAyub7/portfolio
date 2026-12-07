import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is one page now; keep old section URLs working.
  async redirects() {
    return ["about", "skills", "projects", "contact"].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
