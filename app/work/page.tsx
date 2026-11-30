import type { Metadata } from "next";
import { WorkList } from "../components/WorkList";
import { projects, site } from "../lib/content";
import { pageMetadata } from "../lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Work",
  description: `Selected work by ${site.name}: ${projects.map((project) => project.title).join(", ")}.`,
});

export default function WorkPage() {
  return <WorkList projects={projects} />;
}
