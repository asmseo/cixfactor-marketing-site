import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPostSlugs } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { hreflang, SITE } from "@/lib/slugs";
import BlogPostPage from "@/components/blog/BlogPostPage";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs("pt-BR");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "pt-BR");
  if (!post) return {};

  const title       = post.seoTitle       || post.title;
  const description = post.seoDescription || post.excerpt || undefined;
  const ogImage     = post.seoOgImage?.asset
    ? urlFor(post.seoOgImage).width(1200).height(630).fit("crop").url()
    : post.mainImage?.asset
      ? urlFor(post.mainImage).width(1200).height(630).fit("crop").url()
      : undefined;

  return {
    title,
    description,
    robots: post.seoNoIndex ? { index: false } : undefined,
    openGraph: { title, description, images: ogImage ? [ogImage] : undefined },
    ...hreflang(`/pt-br/blog/${slug}`, `/en/blog/${slug}`),
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "pt-BR");
  if (!post) notFound();

  return <BlogPostPage post={post} locale="pt-br" initialLang="pt" />;
}
