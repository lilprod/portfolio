import { useEffect, useMemo, useState, type JSX } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { profile } from '../../data/profile'
import { useI18n, type Dictionary } from '../../i18n'
import { Button } from '../ui/Button'
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon, PinIcon } from '../ui/icons'
import { Section } from '../ui/Section'

const makeSchema = (t: Dictionary) =>
  z.object({
    name: z.string().trim().min(2, t.contact.errors.name),
    email: z.string().trim().email(t.contact.errors.email),
    message: z.string().trim().min(10, t.contact.errors.message).max(2000, t.contact.errors.messageMax),
    website: z.string().optional(), // honeypot : doit rester vide
  })

type FormValues = z.infer<ReturnType<typeof makeSchema>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'mt-2 block w-full rounded-[10px] border border-line-strong bg-bg px-3.5 py-3 text-base text-ink transition-colors placeholder:text-muted hover:border-ink focus:border-glow focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_28%,transparent)] focus:outline-none aria-[invalid=true]:border-danger'

const formId: string | undefined = import.meta.env.VITE_FORMSPREE_ID

export function Contact() {
  const { t, lang } = useI18n()
  const [status, setStatus] = useState<Status>('idle')
  const schema = useMemo(() => makeSchema(t), [t])

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  // Changement de langue : revalide pour retraduire les erreurs déjà affichées
  const hasErrors = Object.keys(errors).length > 0
  useEffect(() => {
    if (hasErrors) void trigger()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  const onSubmit = async (values: FormValues) => {
    // Un bot remplit le champ caché : on simule un succès sans rien envoyer
    if (values.website) {
      setStatus('sent')
      reset()
      return
    }
    if (!formId) return

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const fieldBlock = (
    id: 'name' | 'email' | 'message',
    label: string,
    input: JSX.Element,
  ) => (
    <div>
      <label htmlFor={id} className="text-[0.9375rem] font-medium">
        {label}
      </label>
      {input}
      {errors[id] && (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {errors[id]?.message}
        </p>
      )}
    </div>
  )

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
            {!formId ? (
              <p className="mt-4 text-muted">
                {t.contact.unavailable}{' '}
                <a href={`mailto:${profile.email}`} className="font-semibold text-accent underline underline-offset-4">
                  {profile.email}
                </a>
              </p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {fieldBlock(
                    'name',
                    t.contact.name,
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={field}
                      {...register('name')}
                    />,
                  )}
                  {fieldBlock(
                    'email',
                    t.contact.email,
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={field}
                      {...register('email')}
                    />,
                  )}
                </div>
                {fieldBlock(
                  'message',
                  t.contact.message,
                  <textarea
                    id="message"
                    rows={6}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`${field} resize-y`}
                    {...register('message')}
                  />,
                )}

                {/* Honeypot : invisible pour les humains */}
                <div aria-hidden="true" className="absolute -left-[9999px] top-0">
                  <label htmlFor="website">Website</label>
                  <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                  <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto">
                    {status === 'sending' ? t.contact.sending : t.contact.send}
                  </Button>
                  <p role="status" aria-live="polite" className="text-sm">
                    {status === 'sent' && <span className="text-accent">{t.contact.sent}</span>}
                    {status === 'error' && <span className="text-danger">{t.contact.failed}</span>}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}
