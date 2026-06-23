import type { Metadata } from "next";
import { getPostsByLanguage } from "@/lib/queries";
import { hreflang } from "@/lib/slugs";
import BlogListPage from "@/components/blog/BlogListPage";

export const metadata: Metadata = {
  title: "Blog | CixFactor",
  description: "Resources on churn, retention, portfolio visibility and growth for agencies.",
  ...hreflang("/pt-br/blog", "/en/blog"),
};

export default async function Page() {
  const posts = await getPostsByLanguage("en");
  return <BlogListPage posts={posts} locale="en" initialLang="en" />;
}
