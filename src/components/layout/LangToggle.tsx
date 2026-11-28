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
      className="grid h-11 min-w-11 place-items-center rounded-full px-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
    >
      {next.toUpperCase()}
    </button>
  )
}
