import { type SchemaTypeDefinition } from "sanity";

import author       from "./author";
import blogCategory from "./blogCategory";
import ctaBlock     from "./ctaBlock";
import post         from "./post";

export const schemaTypes: SchemaTypeDefinition[] = [
  author,
  blogCategory,
  ctaBlock,
  post,
];
