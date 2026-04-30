import Link from "next/link";
import { getArtigos } from "@/lib/artigos";

export default async function Home() {
  const artigos = await getArtigos();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Últimos artigos</h1>

      <div className="space-y-6">
        {artigos.map((artigo) => (
          <div
            key={artigo.slug}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {artigo.title}
            </h2>

            <p className="text-gray-600 mb-3">
              {artigo.description}
            </p>

            <p className="text-sm text-gray-400 mb-4">
              {artigo.author} •{" "}
              {new Date(artigo.date).toLocaleDateString("pt-BR")}
            </p>

            <Link
              href={`/artigos/${artigo.slug}`}
              className="text-blue-600 font-medium hover:underline"
            >
              Ler artigo →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}