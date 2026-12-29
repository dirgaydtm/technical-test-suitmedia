import type { Metadata } from "next";
import { Banner } from "@/shared/components/banner";

export const metadata: Metadata = { title: "Ideas" };

export default function IdeasPage() {
  return (
    <Banner
      title="Ideas"
      subtitle="Where all our great things begin"
      image="/banner.jpg"
    />
  );
}
