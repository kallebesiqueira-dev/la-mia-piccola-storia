import { siteConfig } from '@/config/site'

export const env = {
  appUrl: import.meta.env.VITE_APP_URL || siteConfig.url,
}
