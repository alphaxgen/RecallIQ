import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import {
  Check,
  CheckCircle2,
  PlayCircle,
  Search,
  Subtitles,
  Workflow,
  Mic,
  Mail,
} from 'lucide-react'
import ArrowNarrowRightIcon from '@/components/ui/arrow-narrow-right-icon'
import './App.css'

const loaderWords = ['Summaries', 'Transcripts', 'Highlights', 'Action Items']

const trustChips = [
  'No credit card',
  'Fast setup (30 min)',
  'Works across meetings + messaging',
  'Privacy-conscious by design',
]

const features = [
  { icon: Subtitles, title: 'Auto summaries', description: 'Clean lines. Decision points flagged.' },
  { icon: Search, title: 'Searchable transcripts', description: 'Find the exact moment a decision shifted.' },
  { icon: CheckCircle2, title: 'Auto action items', description: 'Convert talk into next steps, assigned to people.' },
  { icon: PlayCircle, title: 'Instant highlights', description: 'Skip to moments that matter. Replay once or 100x.' },
  { icon: Workflow, title: 'One search', description: 'Meetings + emails + notes. Answers in seconds.' },
  { icon: Mic, title: 'Speaker scores', description: 'Clarity. Pacing. Participation. Private feedback loop.' },
]

const testimonials = [
  { quote: 'It feels like the product sat in the meeting and did the note-taking for us.', name: 'Product Ops Lead' },
  { quote: 'Decisions stay surfaced. No more "Wait, what did we agree to?" moments.', name: 'Customer Success Manager' },
  { quote: 'The summaries are clean enough to send immediately after a call.', name: 'Founder, B2B SaaS' },
]

const pricingPlans = [
  { name: 'Starter', price: '$0', summary: 'For individuals getting started.', features: ['5 meeting transcripts per month', 'Basic summaries', 'Search', 'Standard support'], cta: 'Start free', featured: false },
  { name: 'Team', price: '$19', summary: 'For growing teams that need more volume.', features: ['Unlimited transcripts', 'Highlights and playback', 'Action items and recap emails', 'Premium integrations'], cta: 'Try Team', featured: true },
  { name: 'Business', price: 'Custom pricing', summary: 'For organizations that need control and rollout support.', features: ['SSO', 'Admin controls', 'Data retention controls', 'Team onboarding'], cta: 'Custom pricing', featured: false },
]

const footerSections = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Security', href: '#security' },
      { label: 'Waitlist', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Why Teams Lose Context', href: '/blog/why-teams-lose-context' },
      { label: 'Help Center', href: '/help' },
      { label: 'Release Notes', href: '/updates' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Trust',
    links: [
      { label: 'Security', href: '/security' },
      { label: 'SOC2', href: '/security/soc2' },
      { label: 'Data Handling', href: '/privacy#data' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
]

type FormState = { fullName: string; workEmail: string; company: string; teamSize: string; goal: string }

function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: { eyebrow: string; title: string; subtitle: string; align?: 'left' | 'center' }) {
  return (
    <motion.div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
      <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/55">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl italic tracking-[-0.03em] text-white sm:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-white/62 sm:text-lg">{subtitle}</p>
    </motion.div>
  )
}

export default function App() {
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [showLoader, setShowLoader] = useState(true)
  const [loaderWordIndex, setLoaderWordIndex] = useState(0)
  const [loaderCount, setLoaderCount] = useState(12)
  const [loaderProgress, setLoaderProgress] = useState(4)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<FormState>({ fullName: '', workEmail: '', company: '', teamSize: '', goal: '' })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const progress = { value: 4 }
    const counter = { value: 12 }
    const wordsTimer = window.setInterval(() => setLoaderWordIndex((c) => (c + 1) % loaderWords.length), 620)
    const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } })
    timeline.to(progress, { value: 100, duration: 3.15, onUpdate: () => setLoaderProgress(Math.max(4, Math.round(progress.value))) }, 0)
    timeline.to(counter, { value: 99, duration: 3.15, onUpdate: () => setLoaderCount(Math.max(12, Math.round(counter.value))) }, 0)
    const fadeTimer = window.setTimeout(() => {
      if (!overlayRef.current) return setShowLoader(false)
      gsap.to(overlayRef.current, { opacity: 0, y: -24, duration: 0.85, ease: 'power2.inOut', onComplete: () => setShowLoader(false) })
    }, 3400)
    return () => {
      window.clearInterval(wordsTimer)
      window.clearTimeout(fadeTimer)
      timeline.kill()
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }))
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true) }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-text-primary selection:bg-white/15 selection:text-white">
      {showLoader && (
        <div ref={overlayRef} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-6 backdrop-blur-2xl">
          <div className="surface-panel relative flex h-[min(100%,44rem)] w-full max-w-6xl flex-col overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="flex items-center justify-between text-sm font-medium uppercase tracking-[0.3em] text-white/70">
              <div className="flex items-center gap-3">
                <img src="/images/primary-logo.png" alt="RecallIQ" className="h-8 w-auto" />
              </div>
              <span className="text-white/35">Initializing</span>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
              <motion.p key={loaderWordIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }} className="font-display text-5xl italic tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                {loaderWords[loaderWordIndex]}
              </motion.p>
              <p className="max-w-xl text-sm leading-7 text-white/50 sm:text-base">Preparing a premium work surface for summaries, transcripts, highlights, and next steps.</p>
            </div>

            <div className="flex items-end justify-between gap-4 text-white/55">
              <div>
                <div className="text-xs uppercase tracking-[0.35em] text-white/35">Progress</div>
                <div className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-white">{loaderCount}</div>
              </div>
              <div className="text-right">
                <div className="text-xs uppercase tracking-[0.35em] text-white/35">Loading</div>
                <div className="mt-2 text-sm text-white/65">Motion system and page state</div>
              </div>
            </div>

            <div className="mt-6 h-px w-full rounded-full bg-white/8">
              <div className="h-full rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.18),rgba(255,255,255,0.96),rgba(255,255,255,0.18))] shadow-[0_0_24px_rgba(255,255,255,0.3)] transition-[width] duration-150" style={{ width: `${loaderProgress}%` }} />
            </div>
          </div>
        </div>
      )}

      <header className="fixed left-1/2 top-5 z-40 w-[min(1160px,calc(100vw-1.25rem))] -translate-x-1/2 px-2 sm:top-6">
        <nav className={`surface-panel flex items-center justify-between rounded-full px-4 py-3 transition-all duration-300 sm:px-6 ${scrolled ? 'shadow-[0_24px_90px_-40px_rgba(0,0,0,0.95)]' : ''}`}>
          <a href="#hero" className="flex items-center gap-3 text-sm font-semibold tracking-[0.28em] text-white"><img src="/images/primary-logo.png" alt="RecallIQ" className="h-7 w-auto" /></a>
          <div className="hidden items-center gap-6 text-sm text-white/58 md:flex">
            <a href="#features" className="transition-colors hover:text-white">Features</a>
            <a href="#pricing" className="transition-colors hover:text-white">Pricing</a>
            <a href="#security" className="transition-colors hover:text-white">Security</a>
            <a href="#contact" className="transition-colors hover:text-white">Contact</a>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:border-white/24 hover:bg-white/12">Join the waitlist <ArrowNarrowRightIcon size={16} className="shrink-0" /></a>
        </nav>
      </header>

      <main className="relative">
        <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_32%),radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_35%,rgba(0,0,0,0.7))]" />
          <img src="/images/banner-img-1.png" alt="RecallIQ dashboard showing auto-generated meeting summary with action items" className="absolute inset-0 -z-30 h-full w-full object-cover object-center opacity-20 saturate-0" />
          <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(4,4,5,0.3),rgba(4,4,5,0.78)_65%,rgba(4,4,5,0.98))]" />
          <div className="absolute left-1/2 top-20 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-white/8 blur-[130px]" />

          <div className="relative mx-auto grid w-full max-w-[88rem] items-center gap-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(22rem,34rem)] lg:gap-24 xl:grid-cols-[minmax(0,1.08fr)_minmax(24rem,38rem)] xl:gap-28">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="max-w-[42rem] lg:max-w-[41rem] xl:max-w-[44rem]">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/65"><img src="/images/logo.svg" alt="RecallIQ" className="h-4 w-4" />Work context. Captured. Shared.</div>

              <h1 className="mt-6 max-w-[41rem] text-balance text-[2.35rem] font-semibold leading-[0.94] tracking-[-0.06em] text-white sm:text-5xl sm:leading-[0.9] lg:text-[4.05rem] lg:leading-[0.86]">
                <motion.span initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.6, ease: 'easeOut' }} className="block whitespace-nowrap text-[clamp(1.65rem,7.25vw,4.05rem)]">Meetings, emails, messages.</motion.span>
                <motion.span initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14, duration: 0.6, ease: 'easeOut' }} className="block">Never lost again.</motion.span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-7 text-white/58 sm:text-lg">Every conversation. Auto-captured. Auto-organized. Focus back on work, not note-taking.</p>

              <div className="mt-8 flex flex-row gap-3 sm:flex-row sm:items-center">
                <a href="#contact" className="group inline-flex flex-1 min-w-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white px-5 py-2.5 text-sm font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white/90 sm:flex-none sm:w-auto"><span>Join the waitlist</span><ArrowNarrowRightIcon size={16} className="shrink-0" /></a>
                <a href="#features" className="group inline-flex flex-1 min-w-0 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/6 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/20 hover:bg-white/10 sm:flex-none sm:w-auto"><span>Watch demo (2 min)</span><ArrowNarrowRightIcon size={16} className="shrink-0" /></a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">{trustChips.map((chip) => (<span key={chip} className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-medium tracking-[0.08em] text-white/72">{chip}</span>))}</div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40, scale: 0.96 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }} className="relative justify-self-end lg:pl-8 xl:pl-14">
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} className="ml-auto w-full max-w-[22rem] sm:max-w-[28rem] lg:max-w-[31rem] xl:max-w-[34rem]">
                <div className="relative overflow-hidden rounded-[2rem] shadow-[0_42px_120px_-45px_rgba(0,0,0,0.98)] ring-1 ring-white/10">
                  <img src="/images/hero.png" alt="RecallIQ product dashboard preview" className="h-[18rem] w-full object-cover object-[82%_50%] sm:h-[22rem] lg:h-[26rem] xl:h-[30rem]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.42)_70%,rgba(0,0,0,0.82))]" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Testimonials" title="Trusted by teams that live in meetings" subtitle="Real-world feedback, shaped like beta notes, to keep the tone product-led and believable." align="center" />

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
                {testimonials.map((t, i) => (
                  <motion.article key={t.quote} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeOut' }} className="surface-panel rounded-[1.6rem] p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/7 text-sm font-semibold text-white/86">{t.name.split(' ').map((w) => w[0]).join('')}</div>
                      <div>
                        <p className="text-sm font-medium text-white">{t.name}</p>
                        <p className="text-sm text-white/45">Beta user feedback</p>
                      </div>
                    </div>
                    <p className="mt-6 text-lg leading-8 text-white/72">“{t.quote}”</p>
                  </motion.article>
                ))}

            </div>

            <motion.div id="security" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.75, ease: 'easeOut' }} className="surface-panel mt-6 overflow-hidden rounded-[2rem] p-6 lg:p-8">
              <div className="grid gap-6 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
                <div><p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/55">Security</p><h3 className="mt-4 font-display text-3xl italic tracking-[-0.03em] text-white sm:text-4xl">Built for teams with controls</h3><p className="mt-4 max-w-2xl text-base leading-8 text-white/62">Access locked down. Context stays yours. No vendor lock-in. Built for teams that handle sensitive work.</p><div className="mt-6 grid grid-cols-2 gap-3">{[{ top: 'Admin', bottom: 'controls' }, { top: 'Data retention', bottom: 'in your hands' }, { top: 'Private', bottom: 'by default' }, { top: 'No vendor', bottom: 'lock-in' }].map((item) => (<div key={`${item.top}-${item.bottom}`} className="flex min-h-[4.5rem] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-center text-white/72"><span className="block text-sm leading-5">{item.top}</span><span className="block text-sm leading-5">{item.bottom}</span></div>))}</div><p className="mt-3 text-sm text-white/50">Compliance: <a href="/security/soc2" className="underline">View SOC2 certification</a></p></div>
                <div className="relative overflow-hidden rounded-[2rem] shadow-[0_34px_110px_-50px_rgba(0,0,0,0.95)]"><img src="/images/banner-img-1.png" alt="RecallIQ dashboard showing auto-generated meeting summary with action items" className="h-full min-h-[18rem] w-full object-cover object-center" /><div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.4)_72%,rgba(0,0,0,0.72))]" /></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Feature showcase" title="Capture every conversation. Organize everything." subtitle="Capture the conversation. Summarize the important parts. Turn every meeting into something useful." />
            <p className="mt-3 text-sm text-white/50">Read why teams lose context: <a href="/blog/why-teams-lose-context" className="underline">Why Teams Lose Context</a></p>

            <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }} className="lg:col-span-6">
                <div className="relative h-full min-h-[40rem] overflow-hidden rounded-[1.75rem] shadow-[0_36px_110px_-50px_rgba(0,0,0,0.96)]"><img src="/images/banner-img-2.png" alt="RecallIQ connected workspace showing search, highlights, and action items" className="h-full w-full object-cover object-center" /><div className="absolute inset-0 rounded-[1.75rem] bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.45)_72%,rgba(0,0,0,0.8))]" /></div>
              </motion.div>

              <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2 auto-rows-fr">{features.map((feature, index) => { const Icon = feature.icon; return (<motion.article key={feature.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }} className="surface-panel rounded-[1.6rem] p-5"><motion.div animate={{ y: [0, -2, 0], rotate: [0, 0.75, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.12 }} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-white/88"><Icon className="h-5 w-5" /></motion.div><h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-white">{feature.title}</h3><p className="mt-3 text-sm leading-7 text-white/60">{feature.description}</p></motion.article>) })}</div>
            </div>
          </div>
        </section>

        <section id="pricing" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Pricing" title="Simple plans for individuals and teams" subtitle="Free forever for 5 meetings/month. Upgrade when your team scales." align="center" />
            <p className="mt-3 text-sm text-white/50">Privacy details: <a href="/privacy" className="underline">Privacy & Data</a></p>

            <div className="mt-14 grid gap-4 lg:grid-cols-3">{pricingPlans.map((plan) => (<motion.article key={plan.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: 'easeOut' }} className={`surface-panel flex flex-col rounded-[1.75rem] p-6 ${plan.featured ? 'border-white/18 bg-white/10 shadow-[0_30px_120px_-55px_rgba(255,255,255,0.2)]' : ''}`}><div className="flex items-center justify-between gap-3"><div><p className="text-sm uppercase tracking-[0.35em] text-white/45">{plan.name}</p><h3 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-white">{plan.price}</h3></div>{plan.featured ? (<span className="rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/72">Popular</span>) : null}</div><p className="mt-4 text-sm leading-7 text-white/58">{plan.summary}</p><ul className="mt-6 space-y-3 text-sm text-white/74">{plan.features.map((f) => (<li key={f} className="flex items-start gap-3"><span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/7 text-white/85"><Check className="h-3.5 w-3.5" /></span><span>{f}</span></li>))}</ul><a href="#contact" className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-300 ${plan.featured ? 'bg-white text-black hover:bg-white/90' : 'border border-white/12 bg-white/7 text-white hover:border-white/20 hover:bg-white/10'}`}>{plan.cta}<ArrowNarrowRightIcon size={16} className="shrink-0" /></a></motion.article>))}</div>

            <p className="mt-6 text-center text-sm text-white/46">No hidden setup fees. Upgrade only when you need scale.</p>
          </div>
        </section>

        <section id="contact" className="px-4 py-20 pb-28 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.95fr_1.05fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="surface-panel overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/55">Get early access</p>
              <h2 className="mt-4 font-display text-4xl italic tracking-[-0.03em] text-white sm:text-5xl">Join the waitlist and be first to test the MVP.</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/62">Share a few details and I’ll follow up with early access details when the product is ready for the next round of testers.</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">{['Product feedback loop', 'Private rollout first', 'No spam, no noise', 'Built for serious teams'].map((item) => (<div key={item} className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/72">{item}</div>))}</div>

              <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/35 p-5"><div className="flex items-center gap-3 text-sm font-medium text-white/78"><Mail className="h-4 w-4" />Success message</div><p className="mt-2 text-sm leading-7 text-white/54">You are in. We will reach out with early access details.</p></div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="surface-panel overflow-hidden rounded-[2rem] p-6 sm:p-8">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: 'easeOut' }} className="flex min-h-[28rem] flex-col items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/6 px-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/12 bg-white/10 text-white shadow-[0_0_40px_rgba(255,255,255,0.1)]"><CheckCircle2 className="h-8 w-8" /></div>
                  <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white">You are in.</h3>
                  <p className="mt-3 max-w-md text-base leading-8 text-white/62">We will reach out with early access details.</p>
                </motion.div>
              ) : (
                <form className="grid gap-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm text-white/70">Full name<input name="fullName" value={form.fullName} onChange={handleChange} required className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/22" placeholder="Avery Chen" /></label><label className="grid gap-2 text-sm text-white/70">Work email<input type="email" name="workEmail" value={form.workEmail} onChange={handleChange} required className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/22" placeholder="avery@company.com" /></label></div>
                  <div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm text-white/70">Company<input name="company" value={form.company} onChange={handleChange} required className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/22" placeholder="Northstar Studio" /></label><label className="grid gap-2 text-sm text-white/70">Team size<select name="teamSize" value={form.teamSize} onChange={handleChange} required className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors focus:border-white/22"><option value="" className="bg-black">Select team size</option><option value="1-5" className="bg-black">1-5</option><option value="6-20" className="bg-black">6-20</option><option value="21-50" className="bg-black">21-50</option><option value="50+" className="bg-black">50+</option></select></label></div>
                  <label className="grid gap-2 text-sm text-white/70">What do you want the product to solve?<textarea name="goal" value={form.goal} onChange={handleChange} required rows={6} className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/22" placeholder="Example: we need cleaner meeting follow-up, faster recap emails, and a searchable history of decisions." /></label>
                  <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white/90">Join the waitlist <ArrowNarrowRightIcon size={16} className="shrink-0" /></button>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="relative sticky bottom-0 z-0 mt-16 bg-[linear-gradient(180deg,rgba(2,2,3,0)_0%,rgba(5,5,6,0.4)_18%,rgba(8,8,9,0.84)_42%,rgba(4,4,5,0.98)_100%)] px-4 pb-4 pt-16 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.24),transparent_56%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.08),transparent_34%)] blur-2xl" />
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-t-[2rem] border border-white/8 border-b-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] px-5 py-6 shadow-[0_-30px_120px_-55px_rgba(0,0,0,0.95)] backdrop-blur-3xl sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_42%),radial-gradient(circle_at_bottom,rgba(129,140,248,0.16),transparent_34%)]" />
          <div className="relative flex flex-col gap-8 text-center lg:flex-row lg:items-start lg:justify-between lg:text-left">
            <div className="mx-auto max-w-sm lg:mx-0">
              <img src="/images/primary-logo.png" alt="RecallIQ" className="h-7 w-auto" />
              <p className="mt-3 text-xs leading-6 text-white/55">Work memory for teams that want every meeting, email, and message captured, organized, and easy to revisit.</p>
            </div>

            <div className="grid flex-1 justify-items-center gap-5 text-center sm:grid-cols-2 sm:justify-items-center xl:grid-cols-4 lg:text-left lg:justify-items-start">
              {footerSections.map((section) => (
                <div key={section.title} className="w-full max-w-[12rem] sm:max-w-none">
                  <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.35em] text-white/45">{section.title}</h3>
                  <ul className="mt-3 space-y-2 text-xs text-white/64">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="transition-colors hover:text-white">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-5 flex flex-col gap-2 border-t border-white/8 pt-4 text-center text-[0.72rem] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p>© 2026 RecallIQ.</p>
            <p>Privacy Policy, Terms, Security, and SOC2 links live here.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
