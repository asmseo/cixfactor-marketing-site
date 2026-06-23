type PtSpan = { _type?: string; text?: string };
type PtChild = PtSpan | Record<string, unknown>;

type PtBlock = {
  _type?: string;
  _key?: string;
  style?: string;
  children?: PtChild[];
};

function plainTextFromChildren(children: PtChild[] | undefined): string {
  if (!children?.length) return "";
  return children
    .map((node) => {
      if (!node || typeof node !== "object") return "";
      const o = node as PtSpan;
      if (o._type === "span" && typeof o.text === "string") return o.text;
      return "";
    })
    .join("")
    .trim();
}

export type TocItem = { id: string; text: string };

/** Extrai os H2 do Portable Text para montar o índice do artigo. */
export function extractH2TocFromBody(
  body: Record<string, unknown>[] | undefined,
): TocItem[] {
  if (!body?.length) return [];
  const items: TocItem[] = [];
  for (const raw of body) {
    const block = raw as PtBlock;
    if (block._type !== "block" || block.style !== "h2") continue;
    const id = typeof block._key === "string" ? block._key : "";
    if (!id) continue;
    const text = plainTextFromChildren(block.children);
    if (!text) continue;
    items.push({ id, text });
  }
  return items;
}

/** Estima tempo de leitura em minutos. */
export function estimateReadingTime(
  body: Record<string, unknown>[] | undefined,
): string {
  if (!body?.length) return "1 min";
  let wordCount = 0;
  for (const raw of body) {
    const b = raw as PtBlock & { intro?: string; label?: string };
    if (b._type === "block" && Array.isArray(b.children)) {
      for (const child of b.children) {
        const c = child as PtSpan;
        if (c._type !== "span" || typeof c.text !== "string") continue;
        wordCount += c.text.trim().split(/\s+/).filter(Boolean).length;
      }
    }
    if (b._type === "ctaBlock") {
      wordCount += (b.intro ?? "").split(/\s+/).filter(Boolean).length;
      wordCount += (b.label ?? "").split(/\s+/).filter(Boolean).length;
    }
  }
  return `${Math.max(1, Math.ceil(wordCount / 220))} min`;
}
