import { site } from "../lib/content";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative z-10 flex flex-col items-center gap-2 px-4 pt-16 pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-[13px] text-white mix-blend-difference lg:pt-24 lg:pb-4">
      <a href={`mailto:${site.email}`} className="underline-offset-2 hover:underline lg:hidden">
        {site.email}
      </a>
      <a
        href={`https://www.instagram.com/${site.instagram}/`}
        target="_blank"
        rel="noreferrer"
        className="underline-offset-2 hover:underline lg:hidden"
      >
        @{site.instagram}
      </a>
      <p className="leading-none">
        © {year} {site.name}
      </p>
    </footer>
  );
}
