'use client'

import { useState } from 'react'
import COPY from '@/data/copy'
import { Lang } from '@/data/copy'
import { Locale } from '@/lib/slugs'
import Nav from './Nav'
import Footer from './Footer'

type Assunto = 'demo' | 'parceria' | 'suporte' | 'imprensa' | 'outro'

const ASSUNTO_OPTIONS: Record<Lang, { value: Assunto; label: string }[]> = {
  pt: [
    { value: 'demo',      label: 'Quero uma demo' },
    { value: 'parceria',  label: 'Parceria' },
    { value: 'suporte',   label: 'Suporte' },
    { value: 'imprensa',  label: 'Imprensa' },
    { value: 'outro',     label: 'Outro' },
  ],
  en: [
    { value: 'demo',      label: 'I want a demo' },
    { value: 'parceria',  label: 'Partnership' },
    { value: 'suporte',   label: 'Support' },
    { value: 'imprensa',  label: 'Press' },
    { value: 'outro',     label: 'Other' },
  ],
}

const content = {
  pt: {
    eyebrow: 'Contato',
    title: 'Fale com a gente.',
    sub: 'Para demos, dúvidas, parcerias ou imprensa. Respondemos em até 24h.',
    email: 'contact@cixfactor.com',
    emailLabel: 'Prefere e-mail direto?',
    formTitle: 'Envie uma mensagem',
    fields: {
      name: 'Seu nome',
      email: 'Seu e-mail',
      assunto: 'Assunto',
      message: 'Mensagem',
      messagePlaceholder: 'Conte um pouco sobre o que você precisa...',
      submit: 'Enviar mensagem',
    },
    sent: {
      title: 'Mensagem enviada.',
      body: 'Recebemos. Respondemos em até 24h em dias úteis.',
      back: 'Enviar outra mensagem',
    },
    info: [
      { label: 'E-mail', value: 'contact@cixfactor.com' },
      { label: 'Sede',   value: 'São Paulo, Brasil' },
      { label: 'Resposta', value: 'Até 24h em dias úteis' },
    ],
  },
  en: {
    eyebrow: 'Contact',
    title: 'Get in touch.',
    sub: 'For demos, questions, partnerships or press. We reply within 24h.',
    email: 'contact@cixfactor.com',
    emailLabel: 'Prefer a direct email?',
    formTitle: 'Send a message',
    fields: {
      name: 'Your name',
      email: 'Your email',
      assunto: 'Topic',
      message: 'Message',
      messagePlaceholder: 'Tell us a bit about what you need...',
      submit: 'Send message',
    },
    sent: {
      title: 'Message sent.',
      body: 'We got it. We\'ll reply within 24h on business days.',
      back: 'Send another message',
    },
    info: [
      { label: 'Email',    value: 'contact@cixfactor.com' },
      { label: 'HQ',       value: 'São Paulo, Brazil' },
      { label: 'Response', value: 'Within 24h on business days' },
    ],
  },
}

interface Props { initialLang?: Lang; locale?: Locale }

export default function ContactPage({ initialLang = 'pt', locale = 'pt-br' }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = COPY[lang]
  const c = content[lang]
  const options = ASSUNTO_OPTIONS[lang]

  const [form, setForm] = useState({ name: '', email: '', assunto: 'demo' as Assunto, message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // mailto fallback — in production swap for API call
    const subject = encodeURIComponent(`[${form.assunto}] ${form.name}`)
    const body = encodeURIComponent(`Nome: ${form.name}\nEmail: ${form.email}\nAssunto: ${form.assunto}\n\n${form.message}`)
    window.location.href = `mailto:contact@cixfactor.com?subject=${subject}&body=${body}`
    setTimeout(() => { setLoading(false); setSent(true) }, 600)
  }

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} locale={locale} />
      <main>

        {/* ── Hero ── */}
        <section style={{ position: 'relative', padding: 'clamp(80px,10vw,140px) 0 clamp(60px,8vw,100px)', overflow: 'hidden', isolation: 'isolate' }}>
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="container">
            <div style={{ maxWidth: 640 }}>
              <div className="eyebrow" style={{ marginBottom: 28 }}>
                <span className="eyebrow-dot" />
                {c.eyebrow}
              </div>
              <h1 className="display" style={{ fontSize: 'clamp(40px,5.5vw,76px)' }}>
                {c.title}
              </h1>
              <p className="lede" style={{ fontSize: 'clamp(15px,1.2vw,17px)', marginTop: 20 }}>{c.sub}</p>
            </div>
          </div>
        </section>

        {/* ── Form + Info ── */}
        <section style={{ padding: '0 0 var(--pad-section)', borderTop: '1px solid var(--line)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.5fr) minmax(0,1fr)', gap: 'clamp(40px,6vw,80px)', alignItems: 'start', paddingTop: 'clamp(40px,5vw,72px)' }}>

              {/* Form */}
              <div>
                <p style={{ margin: '0 0 28px', fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--fg-3)' }}>
                  {c.formTitle}
                </p>

                {sent ? (
                  <div style={{ border: '1px solid rgba(15,183,164,0.35)', borderRadius: 'var(--radius)', padding: '40px 32px', background: 'rgba(15,183,164,0.05)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <span style={{ fontSize: 32 }}>✓</span>
                    <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em' }}>{c.sent.title}</h2>
                    <p style={{ margin: 0, color: 'var(--fg-2)', fontSize: 15 }}>{c.sent.body}</p>
                    <button
                      onClick={() => { setSent(false); setForm({ name: '', email: '', assunto: 'demo', message: '' }) }}
                      className="btn btn-ghost"
                      style={{ alignSelf: 'flex-start', marginTop: 8 }}
                    >
                      {c.sent.back}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <label style={{ fontSize: 12, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>{c.fields.name}</label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          style={inputStyle}
                          placeholder="Maria Silva"
                        />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <label style={{ fontSize: 12, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>{c.fields.email}</label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          style={inputStyle}
                          placeholder="maria@agencia.com"
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <label style={{ fontSize: 12, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>{c.fields.assunto}</label>
                      <select
                        value={form.assunto}
                        onChange={e => setForm(f => ({ ...f, assunto: e.target.value as Assunto }))}
                        style={{ ...inputStyle, cursor: 'pointer' }}
                      >
                        {options.map(o => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <label style={{ fontSize: 12, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>{c.fields.message}</label>
                      <textarea
                        required
                        rows={6}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                        placeholder={c.fields.messagePlaceholder}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary btn-lg"
                      style={{ alignSelf: 'flex-start', opacity: loading ? 0.7 : 1 }}
                    >
                      {loading ? '...' : c.fields.submit}
                      {!loading && <span aria-hidden="true">→</span>}
                    </button>
                  </form>
                )}
              </div>

              {/* Info sidebar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 40, paddingTop: 8 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {c.info.map(item => (
                    <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-3)' }}>
                        {item.label}
                      </span>
                      <span style={{ fontSize: 15, color: 'var(--fg-2)' }}>{item.value}</span>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--line)', paddingTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-3)' }}>
                    {c.emailLabel}
                  </span>
                  <a
                    href="mailto:contact@cixfactor.com"
                    style={{ fontSize: 15, color: 'var(--accent-2)', wordBreak: 'break-all' }}
                  >
                    contact@cixfactor.com
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>
      <Footer t={t} locale={locale} />
    </>
  )
}

const inputStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid var(--line-2)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--fg)',
  fontSize: 14,
  fontFamily: 'var(--font-body)',
  padding: '11px 14px',
  width: '100%',
  outline: 'none',
  transition: 'border-color .15s',
}
