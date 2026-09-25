import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { profile } from '../../data/profile'
import { useI18n, type Dictionary } from '../../i18n'
import { Button } from '../ui/Button'
import { GithubIcon, LinkedinIcon, MailIcon, PinIcon } from '../ui/icons'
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
  'mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-muted aria-[invalid=true]:border-red-500'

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

  return (
    <Section id="contact" title={t.contact.title} intro={t.contact.intro}>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        {!formId ? (
          <p className="max-w-xl">
            {t.contact.unavailable}{' '}
            <a href={`mailto:${profile.email}`} className="font-medium text-accent underline">
              {profile.email}
            </a>
          </p>
        ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="max-w-xl space-y-5">
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              {t.contact.name}
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={field}
              {...register('name')}
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">
              {t.contact.email}
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={field}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-medium">
              {t.contact.message}
            </label>
            <textarea
              id="message"
              rows={6}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={field}
              {...register('message')}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Honeypot : invisible pour les humains */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label htmlFor="website">Website</label>
            <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
          </div>

          <Button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? t.contact.sending : t.contact.send}
          </Button>

          <p role="status" aria-live="polite" className="min-h-6 text-sm">
            {status === 'sent' && <span className="text-accent">{t.contact.sent}</span>}
            {status === 'error' && <span className="text-red-600 dark:text-red-400">{t.contact.failed}</span>}
          </p>
        </form>
        )}

        <div>
          <h3 className="text-lg font-semibold tracking-tight">{t.contact.direct}</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 hover:text-accent">
                <MailIcon /> {profile.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <PinIcon /> {profile.location}
            </li>
            <li>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 hover:text-accent"
              >
                <GithubIcon /> GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 hover:text-accent"
              >
                <LinkedinIcon /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
