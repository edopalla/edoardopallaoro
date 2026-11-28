"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type Project, groupByYear, padCount } from "../lib/content";

export function WorkList({ projects }: { projects: Project[] }) {
  const firstSlug = projects[0]?.slug ?? null;
  const [activeSlug, setActiveSlug] = useState(firstSlug);
  const groups = groupByYear(projects);

  return (
    <main className="relative min-h-svh px-4 pt-24 pb-16 lg:px-8 lg:pt-28 lg:pb-24">
      <h1 className="sr-only">Work</h1>

      <div aria-hidden="true" className="fixed inset-0 overflow-hidden bg-paper">
        {projects.map((project) => (
          <Image
            key={project.slug}
            src={project.cover.src}
            alt=""
            fill
            sizes="50vw"
            style={{ objectPosition: project.cover.position }}
            className={`scale-105 object-cover blur-md brightness-110 saturate-[0.85] transition-opacity duration-1000 ease-out ${
              activeSlug === project.slug ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <article className="animate-reveal relative mx-auto flex w-full max-w-[56rem] flex-col gap-12 bg-paper px-5 py-8 sm:px-8 lg:gap-16 lg:px-10 lg:py-12">
        <div onMouseLeave={() => setActiveSlug(firstSlug)} className="flex flex-col gap-12 lg:gap-16">
          {groups.map((group) => (
            <section
              key={group.label}
              aria-label={group.label}
              className="grid gap-y-4 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,2fr)_auto] sm:gap-x-5"
            >
              <h2 className="label pt-[0.55em] sm:pt-[0.7em]">{group.label}</h2>
              <ol className="grid grid-cols-[2rem_minmax(0,1fr)_auto] gap-x-4 sm:col-span-3 sm:grid-cols-subgrid sm:gap-x-5">
                {group.projects.map((project, index) => (
                  <li key={project.slug} className="col-span-3 grid grid-cols-subgrid">
                    <Link
                      href={`/${project.slug}`}
                      onMouseEnter={() => setActiveSlug(project.slug)}
                      onFocus={() => setActiveSlug(project.slug)}
                      className="group col-span-3 grid grid-cols-subgrid items-baseline py-1"
                    >
                      <span className="label tabular-nums">{padCount(index + 1)}</span>
                      <span className="text-[clamp(1.125rem,2.1vw,1.5rem)] leading-snug underline-offset-4 group-hover:underline">
                        {project.title}
                      </span>
                      <span className="label text-right">{project.category}</span>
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
