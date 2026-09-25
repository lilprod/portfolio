import { useI18n } from '../../i18n'

export function LangToggle() {
  const { lang, setLang, t } = useI18n()
  const next = lang === 'fr' ? 'en' : 'fr'

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={t.lang.switchTo}
      lang={next}
      className="grid h-10 min-w-10 place-items-center rounded-md px-2 text-sm font-medium text-ink transition-colors hover:text-accent"
    >
      {next.toUpperCase()}
    </button>
  )
}
