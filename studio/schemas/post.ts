import { defineField, defineType } from "sanity";

const SEO_TITLE_MAX = 60;
const SEO_DESC_MAX  = 160;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 96);
}

export default defineType({
  name:  "post",
  title: "Post",
  type:  "document",
  groups: [
    { name: "content", title: "Conteúdo", default: true },
    { name: "seo",     title: "SEO" },
  ],
  fields: [
    defineField({
      name:    "language",
      title:   "Idioma",
      type:    "string",
      group:   "content",
      options: {
        list: [
          { title: "Português (PT-BR)", value: "pt-BR" },
          { title: "English (EN)",      value: "en"    },
        ],
        layout: "radio",
      },
      initialValue: "pt-BR",
      validation: (R) => R.required(),
    }),
    defineField({
      name:       "title",
      title:      "Título",
      type:       "string",
      group:      "content",
      validation: (R) => R.required(),
    }),
    defineField({
      name:  "slug",
      title: "Slug",
      type:  "slug",
      group: "content",
      options: { source: "title", slugify, maxLength: 96 },
      validation: (R) => R.required(),
    }),
    defineField({
      name:       "publishedAt",
      title:      "Data de publicação",
      type:       "datetime",
      group:      "content",
      validation: (R) => R.required(),
    }),
    defineField({
      name:  "author",
      title: "Autor",
      type:  "reference",
      to:    [{ type: "author" }],
      group: "content",
    }),
    defineField({
      name:  "category",
      title: "Categoria",
      type:  "reference",
      to:    [{ type: "blogCategory" }],
      group: "content",
    }),
    defineField({
      name:       "excerpt",
      title:      "Resumo",
      type:       "text",
      rows:       3,
      group:      "content",
      description: "Chamada na listagem. Também usado como meta description se o campo SEO estiver vazio.",
      validation: (R) => R.max(300).warning("Resumos muito longos pesam na listagem."),
    }),
    defineField({
      name:  "mainImage",
      title: "Imagem de capa",
      type:  "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({
          name:  "alt",
          type:  "string",
          title: "Texto alternativo",
          validation: (R) => R.max(125),
        }),
      ],
    }),
    defineField({
      name:  "body",
      title: "Conteúdo",
      type:  "array",
      group: "content",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true }, fields: [
          defineField({ name: "alt", type: "string", title: "Texto alternativo" }),
          defineField({ name: "caption", type: "string", title: "Legenda (opcional)" }),
        ]},
        { type: "ctaBlock" },
      ],
    }),

    // ── SEO ──────────────────────────────────────────────────
    defineField({
      name:  "seoTitle",
      title: "Meta title",
      type:  "string",
      group: "seo",
      description: `Ideal até ${SEO_TITLE_MAX} caracteres. Se vazio, usa o título do post.`,
      validation: (R) => R.max(SEO_TITLE_MAX).warning(`O Google costuma cortar acima de ${SEO_TITLE_MAX} caracteres.`),
    }),
    defineField({
      name:  "seoDescription",
      title: "Meta description",
      type:  "text",
      rows:  3,
      group: "seo",
      description: `Ideal até ${SEO_DESC_MAX} caracteres. Se vazio, usa o resumo.`,
      validation: (R) => R.max(SEO_DESC_MAX).warning(`O Google costuma cortar acima de ${SEO_DESC_MAX} caracteres.`),
    }),
    defineField({
      name:    "seoOgImage",
      title:   "Imagem Open Graph",
      type:    "image",
      group:   "seo",
      description: "Se vazio, usa a capa. Use 1200×630px.",
      options: { hotspot: true },
    }),
    defineField({
      name:         "seoNoIndex",
      title:        "Não indexar este post",
      type:         "boolean",
      group:        "seo",
      initialValue: false,
    }),
  ],

  preview: {
    select: {
      title:         "title",
      media:         "mainImage",
      publishedAt:   "publishedAt",
      language:      "language",
      categoryTitle: "category.title",
      noIndex:       "seoNoIndex",
    },
    prepare({ title, media, publishedAt, language, categoryTitle, noIndex }) {
      const date = publishedAt
        ? new Date(publishedAt).toLocaleDateString("pt-BR")
        : "";
      return {
        title:    title || "Sem título",
        media,
        subtitle: [language, categoryTitle, date, noIndex ? "noindex" : null]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },

  orderings: [
    { title: "Data, mais recente", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
});
