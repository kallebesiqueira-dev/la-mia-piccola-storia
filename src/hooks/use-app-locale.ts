import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '@/config/site'

type SiteLocale = (typeof siteConfig.locales)[number]

export function useAppLocale() {
  const { i18n } = useTranslation()
  const locale = (i18n.resolvedLanguage || siteConfig.defaultLocale) as SiteLocale

  return useMemo(
    () => ({
      locale,
      setLocale: (value: SiteLocale) => void i18n.changeLanguage(value),
    }),
    [i18n, locale],
  )
}
