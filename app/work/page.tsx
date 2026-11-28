import type { Metadata } from "next";
import { WorkList } from "../components/WorkList";
import { projects } from "../lib/content";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return <WorkList projects={projects} />;
}
