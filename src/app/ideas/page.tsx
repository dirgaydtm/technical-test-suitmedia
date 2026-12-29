import type { Metadata } from "next";
import { Suspense } from "react";
import { IdeaList } from "@/features/ideas/components/idea-list";
import { Banner } from "@/shared/components/banner";

export const metadata: Metadata = { title: "Ideas" };

export default function IdeasPage() {
  return (
    <>
      <Banner
        title="Ideas"
        subtitle="Where all our great things begin"
        image="/banner.jpg"
      />
      <Suspense>
        <IdeaList />
      </Suspense>
    </>
  );
}
