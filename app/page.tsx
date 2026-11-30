import type { Metadata } from "next";
import { Overview } from "./components/Overview";
import { overviewProjects, site } from "./lib/content";
import { pageMetadata } from "./lib/seo";

export const metadata: Metadata = pageMetadata({ path: "/", description: site.description });

export default function Home() {
  return <Overview projects={overviewProjects} />;
}
