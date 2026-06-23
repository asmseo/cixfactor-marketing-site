import { defineField, defineType } from "sanity";

export default defineType({
  name:  "ctaBlock",
  title: "CTA",
  type:  "object",
  fields: [
    defineField({
      name:  "intro",
      title: "Texto de destaque (opcional)",
      type:  "text",
      rows:  2,
      validation: (R) => R.max(240),
    }),
    defineField({
      name:  "label",
      title: "Texto do botão",
      type:  "string",
      description: "Ex.: Começar agora, Ver demo",
      validation: (R) => R.required().max(80),
    }),
    defineField({
      name:  "href",
      title: "Link",
      type:  "url",
      description: "URL completa ou caminho interno (ex.: /pt-br/#cta)",
      validation: (R) =>
        R.required().uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "intro" },
    prepare: ({ title, subtitle }) => ({
      title:    title    || "CTA",
      subtitle: subtitle ? String(subtitle).slice(0, 60) : undefined,
    }),
  },
});
