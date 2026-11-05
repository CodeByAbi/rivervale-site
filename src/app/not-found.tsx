import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.notFound.eyebrow };

export default function NotFound() {
  return <NotFoundView />;
}
