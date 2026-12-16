import { useEffect } from 'react'
import { profile } from '../data/profile'

interface Props {
  title: string
  description: string
  path?: string
  image?: string
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

/** Met à jour <title> et les meta à chaque page (rendu côté client). */
export function Seo({ title, description, path = '/', image = '/og-image.png?v=2' }: Props) {
  useEffect(() => {
    const url = new URL(path, profile.siteUrl).toString()
    const img = new URL(image, profile.siteUrl).toString()
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', img)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertCanonical(url)
  }, [title, description, path, image])

  return null
}
