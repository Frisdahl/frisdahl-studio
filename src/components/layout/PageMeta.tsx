import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLocale } from '../../context/LocaleContext'
import { getPageMetaContent, siteName, siteUrl } from '../../data/pageMeta'

interface PageMetaProps {
  /** Page name. Omit on the home page to use the site name alone. */
  title?: string
  /** Falls back to the site description. */
  description?: string
  noIndex?: boolean
}

function setHeadMeta(attribute: 'name' | 'property', key: string, content: string | null) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)

  if (content === null) {
    element?.remove()
    return
  }

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }

  element.content = content
}

function setCanonical(href: string | null) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (href === null) {
    element?.remove()
    return
  }

  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.append(element)
  }

  element.href = href
}

// Updates the single set of head tags from index.html (the static values are
// the fallback for crawlers and link previews that do not run JS), instead of
// rendering duplicates next to them.
export function PageMeta({ title, description, noIndex = false }: PageMetaProps) {
  const { locale } = useLocale()
  const { siteDescription } = getPageMetaContent(locale)
  const fullTitle = title ? `${title} | ${siteName}` : siteName
  const metaDescription = description || siteDescription
  const { pathname } = useLocation()
  // The 404 page has no address of its own to point to.
  const url = noIndex ? null : `${siteUrl}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`

  useEffect(() => {
    document.title = fullTitle
    setHeadMeta('name', 'description', metaDescription)
    setHeadMeta('property', 'og:title', fullTitle)
    setHeadMeta('property', 'og:description', metaDescription)
    setHeadMeta('property', 'og:url', url)
    setHeadMeta('name', 'twitter:title', fullTitle)
    setHeadMeta('name', 'twitter:description', metaDescription)
    setHeadMeta('name', 'robots', noIndex ? 'noindex' : null)
    setCanonical(url)
  }, [fullTitle, metaDescription, noIndex, url])

  return null
}
