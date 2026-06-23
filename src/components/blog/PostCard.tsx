import { PostCard as PostCardType } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { Locale } from "@/lib/slugs";

interface Props {
  post:   PostCardType;
  locale: Locale;
}

export default function PostCard({ post, locale }: Props) {
  const href = `/${locale}/blog/${post.slug}`;
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(
        locale === "pt-br" ? "pt-BR" : "en-US",
        { year: "numeric", month: "short", day: "numeric" },
      )
    : null;

  const imgUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(640).height(360).fit("crop").url()
    : null;

  return (
    <a href={href} style={{
      display:       "flex",
      flexDirection: "column",
      gap:           0,
      border:        "1px solid var(--line)",
      borderRadius:  "var(--radius)",
      overflow:      "hidden",
      background:    "linear-gradient(180deg, rgba(255,255,255,0.025), transparent)",
      textDecoration: "none",
      color:         "inherit",
      transition:    "border-color .2s, transform .2s",
    }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--line-2)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--line)";   (e.currentTarget as HTMLElement).style.transform = "none"; }}
    >
      {/* Cover image */}
      <div style={{ aspectRatio: "16/9", background: "var(--bg-3)", overflow: "hidden" }}>
        {imgUrl ? (
          <img
            src={imgUrl}
            alt={post.mainImage?.alt || post.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em", color: "var(--fg-3)" }}>CXF</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        {post.category && (
          <span style={{
            alignSelf:       "flex-start",
            fontSize:        10,
            letterSpacing:   "0.14em",
            color:           "var(--accent-2)",
            padding:         "3px 8px",
            background:      "rgba(15,183,164,0.1)",
            border:          "1px solid rgba(15,183,164,0.25)",
            borderRadius:    4,
          }}>
            {post.category.title.toUpperCase()}
          </span>
        )}

        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "clamp(17px,1.5vw,20px)", letterSpacing: "-0.02em", lineHeight: 1.25 }}>
          {post.title}
        </h2>

        {post.excerpt && (
          <p style={{ margin: 0, color: "var(--fg-2)", fontSize: 14, lineHeight: 1.6 }}>
            {post.excerpt.length > 140 ? post.excerpt.slice(0, 137) + "…" : post.excerpt}
          </p>
        )}

        <div style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--fg-3)", fontFamily: "var(--font-mono)" }}>
          {post.author?.name && <span>{post.author.name}</span>}
          {post.author?.name && date && <span>·</span>}
          {date && <span>{date}</span>}
        </div>
      </div>
    </a>
  );
}
