import { sanityClient } from "./sanity";

// ── Types ──────────────────────────────────────────────────────────────────

export interface PostCard {
  _id:         string;
  title:       string;
  slug:        string;
  publishedAt: string;
  excerpt:     string | null;
  language:    string;
  mainImage:   { asset: { _ref: string }; alt?: string } | null;
  category:    { title: string; slug: string } | null;
  author:      { name: string; role?: string; avatar?: { asset: { _ref: string } } } | null;
}

export interface PostFull extends PostCard {
  body:           unknown[];
  seoTitle:       string | null;
  seoDescription: string | null;
  seoOgImage:     { asset: { _ref: string } } | null;
  seoNoIndex:     boolean;
}

// ── Projection fragment ────────────────────────────────────────────────────

const CARD_PROJECTION = `
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  language,
  mainImage { asset, alt },
  "category": category->{ title, "slug": slug.current },
  "author": author->{ name, role, avatar { asset } }
`;

// ── Queries ────────────────────────────────────────────────────────────────

/** All posts for a given language, ordered newest first */
export async function getPostsByLanguage(language: "pt-BR" | "en"): Promise<PostCard[]> {
  return sanityClient.fetch(
    `*[_type == "post" && language == $language && defined(slug.current)]
      | order(publishedAt desc) { ${CARD_PROJECTION} }`,
    { language },
    { next: { revalidate: 60 } },
  );
}

/** Single post by slug */
export async function getPostBySlug(slug: string, language: "pt-BR" | "en"): Promise<PostFull | null> {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug && language == $language][0] {
      ${CARD_PROJECTION},
      body,
      seoTitle, seoDescription,
      seoOgImage { asset },
      seoNoIndex
    }`,
    { slug, language },
    { next: { revalidate: 60 } },
  );
}

/** All slugs for static generation */
export async function getAllPostSlugs(language: "pt-BR" | "en"): Promise<string[]> {
  const posts = await sanityClient.fetch<{ slug: string }[]>(
    `*[_type == "post" && language == $language && defined(slug.current)] { "slug": slug.current }`,
    { language },
  );
  return posts.map((p) => p.slug);
}
