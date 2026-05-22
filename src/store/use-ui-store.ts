import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type ThemeMode = 'light' | 'dark'

interface ConsentState {
  essential: boolean
  analytics: boolean
  marketing: boolean
}

interface UiState {
  theme: ThemeMode
  mobileMenuOpen: boolean
  loadingVisible: boolean
  cookieBannerVisible: boolean
  consent: ConsentState
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
  setMobileMenuOpen: (open: boolean) => void
  hideLoading: () => void
  setCookieBannerVisible: (visible: boolean) => void
  setConsent: (consent: ConsentState) => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      mobileMenuOpen: false,
      loadingVisible: true,
      cookieBannerVisible: true,
      consent: {
        essential: true,
        analytics: false,
        marketing: false,
      },
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set({ theme: get().theme === 'light' ? 'dark' : 'light' }),
      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
      hideLoading: () => set({ loadingVisible: false }),
      setCookieBannerVisible: (visible) => set({ cookieBannerVisible: visible }),
      setConsent: (consent) => set({ consent, cookieBannerVisible: false }),
    }),
    {
      name: 'gallo-ui',
      partialize: (state) => ({
        theme: state.theme,
        consent: state.consent,
        cookieBannerVisible: state.cookieBannerVisible,
      }),
    },
  ),
)
