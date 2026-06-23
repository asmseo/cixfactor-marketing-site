import { DocumentTextIcon, TagIcon, UserIcon } from "@sanity/icons";
import type { StructureResolver } from "sanity/structure";

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title("CixFactor Blog")
    .items([
      S.listItem()
        .title("Posts — PT-BR")
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList("post")
            .title("Posts em português")
            .filter('_type == "post" && language == "pt-BR"')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Posts — EN")
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList("post")
            .title("Posts in English")
            .filter('_type == "post" && language == "en"')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.divider(),
      S.listItem()
        .title("Categorias")
        .icon(TagIcon)
        .child(
          S.documentTypeList("blogCategory")
            .title("Categorias")
            .defaultOrdering([{ field: "title", direction: "asc" }]),
        ),
      S.listItem()
        .title("Autores")
        .icon(UserIcon)
        .child(
          S.documentTypeList("author")
            .title("Autores")
            .defaultOrdering([{ field: "name", direction: "asc" }]),
        ),
    ]);
