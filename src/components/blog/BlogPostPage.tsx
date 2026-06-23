'use client'

import { useMemo, useState } from "react";
import { PostFull } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { Locale } from "@/lib/slugs";
import { extractH2TocFromBody, estimateReadingTime } from "@/lib/portable-text-toc";
import COPY, { Lang } from "@/data/copy";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PostBody from "./PostBody";

const UI = {
  "pt-br": {
    back:      "← Voltar ao Blog",
    toc:       "Neste artigo",
    by:        "por",
    cta_title: "Quer ver o CixFactor em ação?",
    cta_sub:   "Agende uma demo e veja como a visão total da carteira muda a operação.",
    cta_btn:   "Agendar demo",
    more:      "Mais posts",
  },
  "en": {
    back:      "← Back to Blog",
    toc:       "In this article",
    by:        "by",
    cta_title: "Want to see CixFactor in action?",
    cta_sub:   "Book a demo and see how full portfolio visibility changes your operation.",
    cta_btn:   "Book a demo",
    more:      "More posts",
  },
} as const;

interface Props {
  post:        PostFull;
  locale:      Locale;
  initialLang: Lang;
}

export default function BlogPostPage({ post, locale, initialLang }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t   = COPY[lang];
  const ui  = UI[locale];

  const tocItems      = useMemo(() => extractH2TocFromBody(post.body as Record<string, unknown>[]), [post.body]);
  const readingTime   = useMemo(() => estimateReadingTime(post.body as Record<string, unknown>[]), [post.body]);

  const heroUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(800).height(600).fit("crop").url()
    : null;

  const avatarUrl = post.author?.avatar?.asset
    ? urlFor(post.author.avatar as Parameters<typeof urlFor>[0]).width(120).height(120).fit("crop").url()
    : null;

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(
        locale === "pt-br" ? "pt-BR" : "en-US",
        { day: "2-digit", month: "long", year: "numeric" },
      )
    : null;

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} locale={locale} />
      <main style={{ paddingTop: "clamp(80px,8vw,120px)" }}>

        <div className="container" style={{ paddingBottom: 20 }}>
          <a href={`/${locale}/blog`} style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.07em", color: "var(--fg-3)", textDecoration: "none", transition: "color .15s" }}
            onMouseEnter={e => ((e.target as HTMLElement).style.color = "var(--accent-2)")}
            onMouseLeave={e => ((e.target as HTMLElement).style.color = "var(--fg-3)")}
          >
            {ui.back}
          </a>
        </div>

        {/* ── 3-column grid ── */}
        <div className="container" style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,200px) minmax(0,1fr) minmax(0,280px)",
          gap: "clamp(24px,3vw,48px)",
          alignItems: "start",
          paddingBottom: "var(--pad-section)",
        }}>

          {/* ── LEFT: Table of Contents ── */}
          <aside style={{
            position: "sticky",
            top: "7rem",
            maxHeight: "calc(100vh - 8rem)",
            overflowY: "auto",
          }}>
            {tocItems.length > 0 && (
              <nav style={{
                padding: "18px 20px",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius)",
                background: "rgba(255,255,255,0.03)",
              }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.14em", color: "var(--accent-2)", margin: "0 0 12px" }}>
                  {ui.toc.toUpperCase()}
                </p>
                <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 8 }}>
                  {tocItems.map(item => (
                    <li key={item.id} style={{ listStyle: "disc", color: "var(--accent)", paddingLeft: 4 }}>
                      <a href={`#${item.id}`} style={{ fontSize: 13, lineHeight: 1.4, color: "var(--fg-2)", textDecoration: "none", transition: "color .15s" }}
                        onMouseEnter={e => ((e.target as HTMLElement).style.color = "var(--accent-2)")}
                        onMouseLeave={e => ((e.target as HTMLElement).style.color = "var(--fg-2)")}
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>

          {/* ── CENTER: Article ── */}
          <article style={{ minWidth: 0 }}>

            {/* Hero: title + image side by side (first fold) */}
            <div style={{ display: "flex", gap: "clamp(24px,3vw,48px)", alignItems: "flex-start", flexWrap: "wrap" }}>
              <header style={{ flex: "1 1 300px", minWidth: 0 }}>
                {post.category && (
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.14em", color: "var(--accent-2)", margin: "0 0 12px" }}>
                    {post.category.title.toUpperCase()}
                  </p>
                )}
                <h1 className="display" style={{ fontSize: "clamp(26px,3.5vw,44px)", lineHeight: 1.15, margin: "0 0 20px" }}>
                  {post.title}
                </h1>
                {/* Meta */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 12px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--fg-3)" }}>
                  {post.author?.name && <span>{ui.by} <strong style={{ color: "var(--fg-2)", fontWeight: 500 }}>{post.author.name}</strong></span>}
                  {date && <><span style={{ opacity: 0.4 }}>·</span><time dateTime={post.publishedAt}>{date}</time></>}
                  <><span style={{ opacity: 0.4 }}>·</span><span>{readingTime} leitura</span></>
                </div>
              </header>

              {heroUrl && (
                <div style={{
                  flex: "0 0 clamp(180px,28%,320px)",
                  aspectRatio: "5/4",
                  borderRadius: "var(--radius)",
                  overflow: "hidden",
                  border: "1px solid var(--line)",
                  background: "var(--bg-3)",
                }}>
                  <img
                    src={heroUrl}
                    alt={post.mainImage?.alt || post.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    loading="eager"
                  />
                </div>
              )}
            </div>

            {/* Body */}
            <div style={{ marginTop: "clamp(36px,4vw,56px)" }}>
              {post.body && post.body.length > 0
                ? <PostBody body={post.body} />
                : post.excerpt && <p className="lede">{post.excerpt}</p>
              }
            </div>

          </article>

          {/* ── RIGHT: Sidebar ── */}
          <aside style={{ minWidth: 0 }}>
            <div style={{ position: "sticky", top: "7rem", display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Author bio */}
              {(post.author?.name || post.author?.role) && (
                <div style={{ padding: "20px", border: "1px solid var(--line)", borderRadius: "var(--radius)", background: "rgba(255,255,255,0.02)" }}>
                  {avatarUrl && (
                    <div style={{ width: 52, height: 52, borderRadius: "50%", overflow: "hidden", border: "1px solid var(--line)", marginBottom: 14 }}>
                      <img src={avatarUrl} alt={post.author?.name || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  )}
                  {post.author?.name && (
                    <p style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, color: "var(--fg)" }}>{post.author.name}</p>
                  )}
                  {post.author?.role && (
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--fg-3)", fontFamily: "var(--font-mono)" }}>{post.author.role}</p>
                  )}
                </div>
              )}

              {/* CTA card */}
              <div style={{
                padding: "22px 20px",
                border: "1px solid rgba(15,183,164,0.3)",
                borderRadius: "var(--radius)",
                background: "rgba(15,183,164,0.04)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}>
                <p style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, color: "var(--fg)", lineHeight: 1.35 }}>
                  {ui.cta_title}
                </p>
                <p style={{ margin: 0, fontSize: 13, color: "var(--fg-2)", lineHeight: 1.6 }}>
                  {ui.cta_sub}
                </p>
                <a href={`/${locale}/#cta`} className="btn btn-primary" style={{ textAlign: "center", marginTop: 4 }}>
                  {ui.cta_btn}
                </a>
                <a href={`/${locale}/blog`} style={{ textAlign: "center", fontSize: 12, color: "var(--fg-3)", fontFamily: "var(--font-mono)", textDecoration: "none", letterSpacing: "0.05em" }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = "var(--accent-2)")}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = "var(--fg-3)")}
                >
                  {ui.more} →
                </a>
              </div>

            </div>
          </aside>

        </div>
      </main>
      <Footer t={t} locale={locale} />
    </>
  );
}
