import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/lib/sanity";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p style={{ margin: "0 0 1.4em", color: "var(--fg-2)", fontSize: 16, lineHeight: 1.8 }}>{children}</p>
    ),
    h2: ({ children, value }) => (
      <h2 id={value?._key} style={{ margin: "2.2em 0 0.6em", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "clamp(22px,2vw,28px)", letterSpacing: "-0.025em", color: "var(--fg)", scrollMarginTop: "6rem" }}>{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 style={{ margin: "1.8em 0 0.5em", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "clamp(18px,1.6vw,22px)", letterSpacing: "-0.02em", color: "var(--fg)" }}>{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 style={{ margin: "1.4em 0 0.4em", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 18, letterSpacing: "-0.015em", color: "var(--fg)" }}>{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote style={{ margin: "1.8em 0", padding: "18px 24px", borderLeft: "3px solid var(--accent)", background: "rgba(15,183,164,0.05)", fontFamily: "var(--font-display)", fontSize: 18, fontStyle: "italic", color: "var(--fg)", lineHeight: 1.6 }}>{children}</blockquote>
    ),
  },

  marks: {
    strong: ({ children }) => <strong style={{ fontWeight: 600, color: "var(--fg)" }}>{children}</strong>,
    em:     ({ children }) => <em style={{ fontStyle: "italic" }}>{children}</em>,
    code:   ({ children }) => <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.88em", background: "rgba(255,255,255,0.06)", padding: "2px 6px", borderRadius: 4, color: "var(--accent-2)" }}>{children}</code>,
    link:   ({ value, children }) => (
      <a href={value?.href} target={value?.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ color: "var(--accent-2)", textDecoration: "underline", textDecorationColor: "rgba(61,217,198,0.35)" }}>
        {children}
      </a>
    ),
  },

  list: {
    bullet:  ({ children }) => <ul style={{ margin: "0 0 1.4em", paddingLeft: 22, display: "flex", flexDirection: "column", gap: 6 }}>{children}</ul>,
    number:  ({ children }) => <ol style={{ margin: "0 0 1.4em", paddingLeft: 22, display: "flex", flexDirection: "column", gap: 6 }}>{children}</ol>,
  },

  listItem: {
    bullet: ({ children }) => <li style={{ color: "var(--fg-2)", fontSize: 16, lineHeight: 1.7 }}>{children}</li>,
    number: ({ children }) => <li style={{ color: "var(--fg-2)", fontSize: 16, lineHeight: 1.7 }}>{children}</li>,
  },

  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const src = urlFor(value).width(880).fit("max").url();
      return (
        <figure style={{ margin: "2em 0" }}>
          <img src={src} alt={value.alt || ""} style={{ width: "100%", borderRadius: "var(--radius)", border: "1px solid var(--line)", display: "block" }} />
          {value.caption && (
            <figcaption style={{ marginTop: 8, fontSize: 13, color: "var(--fg-3)", fontFamily: "var(--font-mono)", textAlign: "center" }}>{value.caption}</figcaption>
          )}
        </figure>
      );
    },

    ctaBlock: ({ value }) => (
      <div style={{ margin: "2.4em 0", padding: "28px 32px", border: "1px solid rgba(15,183,164,0.3)", borderRadius: "var(--radius)", background: "rgba(15,183,164,0.05)", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        {value.intro && (
          <p style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 500, color: "var(--fg)", lineHeight: 1.5 }}>{value.intro}</p>
        )}
        <a href={value.href} className="btn btn-primary btn-lg" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          {value.label} <span aria-hidden="true">→</span>
        </a>
      </div>
    ),
  },
};

export default function PostBody({ body }: { body: unknown[] }) {
  return (
    <div style={{ maxWidth: "68ch" }}>
      <PortableText value={body as Parameters<typeof PortableText>[0]["value"]} components={components} />
    </div>
  );
}
