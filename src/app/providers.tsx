import { useEffect, type PropsWithChildren } from 'react'
import { registerGsapPlugins } from '@/config/gsap'
import { useUiStore } from '@/store/use-ui-store'

export function AppProviders({ children }: PropsWithChildren) {
  const theme = useUiStore((state) => state.theme)

  useEffect(() => {
    registerGsapPlugins()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return children
}
