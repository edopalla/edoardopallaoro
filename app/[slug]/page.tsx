import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "../components/JsonLd";
import { findProject, padCount, projects, site } from "../lib/content";
import { scatter } from "../lib/scatter";
import { pageMetadata, projectDescription, projectSchema } from "../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = findProject(slug);
  if (!project) return {};
  return pageMetadata({
    path: `/${project.slug}`,
    title: project.story ? `${project.title}, ${project.story}` : project.title,
    description: projectDescription(project),
  });
}

export default async function ProjectPage(props: PageProps<"/[slug]">) {
  const { slug } = await props.params;
  const project = findProject(slug);
  if (!project) notFound();

  const position = projects.indexOf(project);
  const next = projects[(position + 1) % projects.length];
  const nextCover = next.cover;
  const total = project.photos.length;

  return (
    <main>
      <JsonLd data={projectSchema(project)} />
      <header className="flex min-h-[62svh] flex-col items-center justify-center gap-4 px-4 pt-24 pb-12 text-center">
        <h1 className="text-[clamp(1.875rem,4.5vw,3.5rem)] leading-[1.05]">{project.title}</h1>
        <dl className="flex flex-wrap items-baseline justify-center gap-x-5 gap-y-2 text-[13px]">
          {project.story && (
            <div className="flex items-baseline gap-1.5">
              <dt className="label">Story</dt>
              <dd>{project.story}</dd>
            </div>
          )}
          <div className="flex items-baseline gap-1.5">
            <dt className="label">Type</dt>
            <dd>{project.category}</dd>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dt className="label">Images</dt>
            <dd className="tabular-nums">({padCount(total)})</dd>
          </div>
        </dl>
      </header>

      <ol className="mx-auto flex max-w-[110rem] flex-col px-4 lg:px-[5vw]">
        {scatter(project.photos, project.slug).map((placement, index) => {
          const photo = project.photos[index];
          return (
            <li
              key={photo.src}
              style={
                {
                  "--width": `${placement.width}%`,
                  "--left": `${placement.left}%`,
                  "--top": `${placement.top}%`,
                  "--mobile-width": `${placement.mobileWidth}%`,
                  "--mobile-left": `${placement.mobileLeft}%`,
                } as React.CSSProperties
              }
              className="mt-[14%] ml-(--mobile-left) w-(--mobile-width) first:mt-0 lg:mt-(--top) lg:ml-(--left) lg:w-(--width)"
            >
              <Image
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={`${project.title}, photograph ${index + 1} of ${total} by ${site.name}`}
                sizes="(max-width: 1024px) 92vw, 45vw"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="h-auto w-full"
              />
            </li>
          );
        })}
      </ol>

      <nav aria-label="Next project" className="flex flex-col items-center gap-5 px-4 pt-[18svh] pb-16 text-center lg:pb-24">
        <Link href={`/${next.slug}`} className="group flex flex-col items-center gap-4">
          <span className="label">Next project</span>
          <Image
            src={nextCover.src}
            width={nextCover.width}
            height={nextCover.height}
            alt=""
            sizes="160px"
            className="h-40 w-auto grayscale transition-[filter] duration-500 group-hover:grayscale-0"
          />
          <span className="text-[clamp(1.5rem,3vw,2.25rem)] leading-tight">{next.title}</span>
        </Link>
        <Link href="/archive" className="text-[13px] underline-offset-2 hover:underline">
          Full archive
        </Link>
      </nav>
    </main>
  );
}
