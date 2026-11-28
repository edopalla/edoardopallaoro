"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type Project, groupByYear, site, toRoman } from "../lib/content";

export function WorkList({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? null);
  const groups = groupByYear(projects);

  return (
    <main className="relative min-h-svh px-4 pt-24 pb-16 lg:px-8 lg:pt-28 lg:pb-24">
      <h1 className="sr-only">Selected work</h1>

      <div aria-hidden="true" className="fixed inset-0 bg-[#e9e9e9]">
        {projects.map((project) => (
          <Image
            key={project.slug}
            src={project.cover.src}
            alt=""
            fill
            sizes="25vw"
            style={{ objectPosition: project.cover.position }}
            className={`scale-110 object-cover blur-2xl brightness-[1.15] contrast-[0.55] grayscale transition-opacity duration-1000 ease-out ${
              activeSlug === project.slug ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <article className="animate-reveal relative mx-auto flex w-full max-w-[60rem] flex-col gap-16 bg-paper p-6 sm:p-8 lg:gap-24 lg:p-10">
        <header className="flex flex-col gap-1 text-[17px] leading-snug lg:text-[19px]">
          <p>{site.discipline}</p>
          {site.location && (
            <p className="flex items-baseline gap-2">
              <span className="small-caps">based</span>
              {site.location}
            </p>
          )}
          <p className="flex items-baseline gap-2">
            <span className="small-caps">e.</span>
            <a href={`mailto:${site.email}`} className="underline-offset-2 hover:underline">
              {site.email}
            </a>
          </p>
        </header>

        <div className="flex flex-col gap-12 lg:gap-16" onMouseLeave={() => setActiveSlug(projects[0]?.slug ?? null)}>
          {groups.map((group) => (
            <section
              key={group.label}
              aria-label={group.label}
              className="grid gap-y-4 sm:grid-cols-[minmax(0,1fr)_2.75rem_minmax(0,1.6fr)] sm:gap-x-5"
            >
              <h2 className="small-caps text-[17px] lg:text-[19px]">({group.label})</h2>
              <ol className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 sm:col-span-2 sm:grid-cols-subgrid">
                {group.projects.map((project, index) => (
                  <li key={project.slug} className="col-span-2 grid grid-cols-subgrid">
                    <Link
                      href={`/${project.slug}`}
                      onMouseEnter={() => setActiveSlug(project.slug)}
                      onFocus={() => setActiveSlug(project.slug)}
                      className="group col-span-2 grid grid-cols-subgrid items-baseline py-0.5 text-[clamp(1.125rem,2.1vw,1.5rem)] leading-snug"
                    >
                      <span className="small-caps text-right">{toRoman(index + 1)}</span>
                      <span className="underline-offset-4 group-hover:underline">
                        {project.story ? `${project.title}, ${project.story}` : project.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
