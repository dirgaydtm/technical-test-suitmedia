import type { Metadata } from "next";
import { PlaceholderPage } from "@/shared/components/placeholder-page";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <PlaceholderPage title="About" />;
}
