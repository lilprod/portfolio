import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

type Tone = 'key' | 'str' | 'com'
type Token = { text: string; tone?: Tone }

// Le panneau de code reste sombre dans les deux thèmes
const tones: Record<Tone, string> = {
  key: 'text-[#f2b23a]',
  str: 'text-[#8fd4b8]',
  com: 'text-[#6f8a82]',
}

// Une écriture comptable qui s'équilibre : le métier (finance) rendu en code
const code: Token[][] = [
  [{ text: 'const ', tone: 'key' }, { text: 'entry = {' }],
  [{ text: '  journal: ' }, { text: '"PUR"', tone: 'str' }, { text: ',' }],
  [{ text: '  lines: [' }],
  [{ text: '    { account: ' }, { text: '"60110000"', tone: 'str' }, { text: ', debit: 1250 },' }],
  [{ text: '    { account: ' }, { text: '"40110000"', tone: 'str' }, { text: ', credit: 1250 },' }],
  [{ text: '  ],' }],
  [{ text: '}' }],
  [{ text: '// debit === credit', tone: 'com' }],
]

// Le seul moment orchestré de la page : les lignes s'écrivent une à une
const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.35, delayChildren: 0.5 } },
}
const row = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25 } },
}

export function Hero() {
  const { t, l } = useI18n()

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ledger-bg absolute inset-0 -z-10" />
      <Container className="grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 id="hero-title" className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-xl sm:text-2xl">{l(profile.title)}</p>
          <p className="mt-4 max-w-[52ch] text-lg text-muted">{l(profile.tagline)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/#projects">{t.hero.work}</Button>
            <Button to="/#contact" variant="outline">
              {t.hero.contact}
            </Button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="overflow-hidden rounded-lg border border-[#24403a] bg-[#0c1b18] text-[#eaf1ec]"
        >
          <div className="border-b border-[#24403a] px-4 py-2 font-mono text-xs text-[#9db2aa]">entry.ts</div>
          <motion.div variants={list} initial="hidden" animate="show" className="overflow-x-auto p-4 font-mono text-[13px] leading-6 sm:text-sm">
            {code.map((line, i) => (
              <motion.div key={i} variants={row} className="whitespace-pre">
                {line.map((token, j) => (
                  <span key={j} className={token.tone ? tones[token.tone] : undefined}>
                    {token.text}
                  </span>
                ))}
              </motion.div>
            ))}
            <motion.div
              variants={row}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-signal px-3 py-1 font-sans text-xs font-medium text-on-signal"
            >
              ✓ {t.hero.balanced}
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
