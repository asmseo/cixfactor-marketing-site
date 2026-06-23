import { defineField, defineType } from "sanity";

export default defineType({
  name:  "author",
  title: "Autor",
  type:  "document",
  fields: [
    defineField({ name: "name",  title: "Nome",  type: "string", validation: (R) => R.required().max(80) }),
    defineField({ name: "role",  title: "Cargo", type: "string", validation: (R) => R.max(80) }),
    defineField({ name: "bio",   title: "Bio",   type: "text", rows: 4, validation: (R) => R.max(400) }),
    defineField({
      name:  "avatar",
      title: "Foto",
      type:  "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Texto alternativo", type: "string" }),
      ],
    }),
    defineField({ name: "linkedinUrl",  title: "LinkedIn (opcional)",  type: "url" }),
    defineField({ name: "twitterUrl",   title: "Twitter/X (opcional)", type: "url" }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "avatar" },
    prepare: ({ title, subtitle, media }) => ({
      title:    title    || "Sem nome",
      subtitle: subtitle || "Sem cargo",
      media,
    }),
  },
});
