import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.notFound.eyebrow };

// An unknown /rooms/<slug>: Figma's own wording.
export default function RoomNotFound() {
  return <NotFoundView variant="room" />;
}
