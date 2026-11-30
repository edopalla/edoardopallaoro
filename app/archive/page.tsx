import type { Metadata } from "next";
import { ArchiveList } from "../components/ArchiveList";
import { projects, site } from "../lib/content";
import { pageMetadata } from "../lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/archive",
  title: "Archive",
  description: `The archive of ${site.name}: ${projects.map((project) => project.title).join(", ")}.`,
});

export default function ArchivePage() {
  return <ArchiveList projects={projects} />;
}
