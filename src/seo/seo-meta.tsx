import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { env } from '@/config/env'
import { siteConfig } from '@/config/site'
import { useAppLocale } from '@/hooks/use-app-locale'

interface SeoMetaProps {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
}

export function SeoMeta({ title, description, image, type = 'website' }: SeoMetaProps) {
  const { pathname } = useLocation()
  const { locale } = useAppLocale()
  const canonical = `${env.appUrl}${pathname}`
  const alternatePt = `${canonical}?lang=pt`
  const alternateIt = `${canonical}?lang=it`
  const alternateEn = `${canonical}?lang=en`
  const fullTitle = `${title} | ${siteConfig.name}`

  return (
    <Helmet>
      <html lang={locale} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image || '/images/arbedo/a4.JPEG'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="pt" href={alternatePt} />
      <link rel="alternate" hrefLang="it" href={alternateIt} />
      <link rel="alternate" hrefLang="en" href={alternateEn} />
      <link rel="alternate" hrefLang="x-default" href={alternatePt} />
    </Helmet>
  )
}
