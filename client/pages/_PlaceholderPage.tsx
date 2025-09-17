import Layout from "@/components/site/Layout";

export default function PlaceholderPage({ title, description }: { title: string; description?: string }) {
  return (
    <Layout>
      <section className="container py-24 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          {description || "This page is coming next. Ask me to generate it and I will fill it in with the exact content you want."}
        </p>
      </section>
    </Layout>
  );
}
