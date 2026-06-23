import type { Metadata } from "next";
import { getPostsByLanguage } from "@/lib/queries";
import { hreflang } from "@/lib/slugs";
import BlogListPage from "@/components/blog/BlogListPage";

export const metadata: Metadata = {
  title: "Blog | CixFactor",
  description: "Recursos sobre churn, retenção, visibilidade de carteira e growth para agências.",
  ...hreflang("/pt-br/blog", "/en/blog"),
};

export default async function Page() {
  const posts = await getPostsByLanguage("pt-BR");
  return <BlogListPage posts={posts} locale="pt-br" initialLang="pt" />;
}
