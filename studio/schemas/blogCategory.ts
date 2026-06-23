import { defineField, defineType } from "sanity";

export default defineType({
  name:  "blogCategory",
  title: "Categoria",
  type:  "document",
  fields: [
    defineField({ name: "title", title: "Nome",  type: "string", validation: (R) => R.required().max(80) }),
    defineField({
      name:    "slug",
      title:   "Slug",
      type:    "slug",
      options: { source: "title", maxLength: 96 },
      validation: (R) => R.required(),
    }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare: ({ title, slug }) => ({ title: title || "Categoria", subtitle: slug ? `/${slug}` : "" }),
  },
});
