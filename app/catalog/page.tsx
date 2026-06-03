import { CatalogView } from "@/components/catalog-view";

export default async function CatalogPage(props: PageProps<"/catalog">) {
  const sp = await props.searchParams;
  const query = typeof sp.q === "string" ? sp.q : "";
  const category = typeof sp.category === "string" ? sp.category : "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* key пересоздаёт компонент при смене параметров поиска из шапки */}
      <CatalogView
        key={`${query}|${category}`}
        initialQuery={query}
        initialCategory={category}
      />
    </div>
  );
}
