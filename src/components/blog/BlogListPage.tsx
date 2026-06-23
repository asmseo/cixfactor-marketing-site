'use client'

import { useState } from "react";
import { PostCard as PostCardType } from "@/lib/queries";
import { Locale } from "@/lib/slugs";
import COPY, { Lang } from "@/data/copy";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PostCard from "./PostCard";

const UI = {
  "pt-br": { eyebrow: "Blog", title: "Recursos para agências que crescem.", sub: "Churn, retenção, visibilidade de carteira e growth para agências.", empty: "Nenhum post publicado ainda." },
  "en":    { eyebrow: "Blog", title: "Resources for agencies that grow.",   sub: "Churn, retention, portfolio visibility and growth for agencies.",  empty: "No posts published yet." },
} as const;

interface Props {
  posts:       PostCardType[];
  locale:      Locale;
  initialLang: Lang;
}

export default function BlogListPage({ posts, locale, initialLang }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t  = COPY[lang];
  const ui = UI[locale];

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} locale={locale} />
      <main>

        {/* Hero */}
        <section style={{ position: "relative", padding: "clamp(80px,10vw,140px) 0 clamp(48px,6vw,80px)", overflow: "hidden", isolation: "isolate" }}>
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow"    aria-hidden="true" />
          <div className="container">
            <div style={{ maxWidth: 640 }}>
              <div className="eyebrow" style={{ marginBottom: 24 }}>
                <span className="eyebrow-dot" />
                {ui.eyebrow}
              </div>
              <h1 className="display" style={{ fontSize: "clamp(32px,4.5vw,62px)" }}>
                {ui.title}
              </h1>
              <p className="lede" style={{ marginTop: 18 }}>{ui.sub}</p>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section style={{ padding: "0 0 var(--pad-section)", borderTop: "1px solid var(--line)" }}>
          <div className="container" style={{ paddingTop: "clamp(40px,5vw,64px)" }}>
            {posts.length === 0 ? (
              <p style={{ color: "var(--fg-3)", fontFamily: "var(--font-mono)", fontSize: 13 }}>{ui.empty}</p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--gap-card)" }}>
                {posts.map((p) => <PostCard key={p._id} post={p} locale={locale} />)}
              </div>
            )}
          </div>
        </section>

      </main>
      <Footer t={t} locale={locale} />
    </>
  );
}
