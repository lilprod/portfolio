import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { Button } from '../ui/Button'
import { ArrowUpRightIcon, ChatIcon, GithubIcon, LinkedinIcon, MailIcon, PinIcon } from '../ui/icons'
import { Section } from '../ui/Section'

export function Contact() {
  const { t } = useI18n()

  return (
    <Section id="contact" title={t.contact.title} invert>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="max-w-[24ch] text-pretty text-[1.625rem] font-semibold leading-[1.15] tracking-[-0.035em] sm:text-[2.25rem]">
            {t.contact.lead}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-8 inline-flex max-w-full items-center gap-2 break-all text-[clamp(1.125rem,4.6vw,1.75rem)] font-medium tracking-[-0.02em] text-accent"
          >
            <span className="link-ink">{profile.email}</span>
            <ArrowUpRightIcon className="size-6 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <h3 className="sr-only">{t.contact.direct}</h3>
          <ul className="mt-10 border-t border-line">
            <li className="flex items-center gap-3 border-b border-line py-4 text-muted">
              <PinIcon /> {profile.location}
            </li>
            <li className="border-b border-line">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-4 transition-colors hover:text-accent"
              >
                <GithubIcon /> GitHub
                <ArrowUpRightIcon className="ml-auto size-4 text-muted" />
              </a>
            </li>
            <li className="border-b border-line">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-4 transition-colors hover:text-accent"
              >
                <LinkedinIcon /> LinkedIn
                <ArrowUpRightIcon className="ml-auto size-4 text-muted" />
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-[0_30px_80px_-40px_color-mix(in_srgb,var(--glow)_45%,transparent)] sm:p-8">
            <h3 className="type-h3 flex items-center gap-2.5 text-[1.5rem]">
              <MailIcon /> {t.contact.write}
            </h3>
            <p className="mt-4 max-w-[40ch] text-pretty text-muted">{t.contact.reach}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={`mailto:${profile.email}?subject=${encodeURIComponent(t.contact.mailSubject)}`} className="sm:flex-1">
                <MailIcon /> {t.contact.mailCta}
              </Button>
              <Button
                href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`}
                external
                variant="outline"
                className="sm:flex-1"
              >
                <ChatIcon /> {t.contact.whatsappCta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
