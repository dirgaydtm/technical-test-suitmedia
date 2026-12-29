export function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="container pt-44 pb-24 text-center">
      <h1 className="text-4xl">{title}</h1>
      <p className="mt-3 text-neutral-500">This page is coming soon.</p>
    </section>
  );
}
