import { getArtigoBySlug, getArtigos } from "@/lib/artigos";
import { notFound } from "next/navigation";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const artigos = await getArtigos();

  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }));
}

export async function generateMetadata({ params }: any) {
  const { slug } = await params; // 👈 AQUI

  const artigo = await getArtigoBySlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      description: "Esse artigo não existe",
    };
  }

  return {
    title: artigo.title,
    description: artigo.description,
  };
}

export default async function ArtigoPage({ params }: any) {
  const { slug } = await params; // 👈 AQUI

  const artigo = await getArtigoBySlug(slug);

  if (!artigo) return notFound();

  return (
    <main>
      <h1 className="text-4xl font-bold mb-2">{artigo.title}</h1>

      <p className="text-gray-500 mb-6">
        {artigo.author} •{" "}
        {new Date(artigo.date).toLocaleDateString("pt-BR")}
      </p>

      <article className="prose">
        {artigo.content}
      </article>
    </main>
  );
}