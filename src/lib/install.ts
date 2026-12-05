import { useCallback, useEffect, useRef, useState } from 'react'

export interface NavigatorLike {
  userAgent?: string
  platform?: string
  maxTouchPoints?: number
  standalone?: boolean
}

export interface StandaloneEnv {
  matchMedia?: (query: string) => { matches: boolean }
  navigatorStandalone?: boolean
  installedFlag?: boolean
}

export const INSTALL_MESSAGES = {
  prompt: 'Install Study Sphere as an app?',
  alreadyInstalled: 'Already installed',
  installed: 'Study Sphere installed as an app.',
  fallbackIos: 'Tap Share, then Add to Home Screen.',
  fallbackOther: 'Open your browser menu and choose Install app or Add to Home screen.',
} as const

export type ToastState =
  | { kind: 'prompt'; message: string }
  | { kind: 'message'; message: string }
  | null

export type InstallOutcome = 'accepted' | 'dismissed' | 'error' | 'unavailable'

export function isIosDevice(
  nav: NavigatorLike = typeof navigator !== 'undefined' ? (navigator as NavigatorLike) : {},
): boolean {
  const ua = nav.userAgent ?? ''
  if (/iPhone|iPad|iPod/i.test(ua)) return true
  const platform = nav.platform ?? ''
  const touchPoints = nav.maxTouchPoints ?? 0
  return (/Mac/i.test(platform) || /Macintosh/i.test(ua)) && touchPoints > 1
}

export function isStandaloneApp(env?: StandaloneEnv): boolean {
  const e: StandaloneEnv = env ?? (typeof window !== 'undefined'
    ? {
        matchMedia: window.matchMedia?.bind(window),
        navigatorStandalone: (window.navigator as NavigatorLike).standalone,
        installedFlag: window.__studySphereInstalled,
      }
    : {})
  if (e.installedFlag) return true
  if (e.navigatorStandalone === true) return true
  if (e.matchMedia?.('(display-mode: standalone)').matches) return true
  if (e.matchMedia?.('(display-mode: fullscreen)').matches) return true
  return false
}

export function getFallbackMessage(nav?: NavigatorLike): string {
  return isIosDevice(nav) ? INSTALL_MESSAGES.fallbackIos : INSTALL_MESSAGES.fallbackOther
}

export function resolveInstallMessage(options: {
  standalone: boolean
  outcome: InstallOutcome
  nav?: NavigatorLike
}): string | null {
  if (options.standalone) return INSTALL_MESSAGES.alreadyInstalled
  if (options.outcome === 'accepted') return INSTALL_MESSAGES.installed
  if (options.outcome === 'dismissed') return null
  return getFallbackMessage(options.nav)
}

export function stripInstallQueryParam(loc: {
  pathname: string
  search: string
  hash: string
}): { hadInstall: boolean; nextUrl: string } {
  const params = new URLSearchParams(loc.search)
  if (!params.has('install')) {
    return { hadInstall: false, nextUrl: `${loc.pathname}${loc.search}${loc.hash}` }
  }
  params.delete('install')
  const query = params.toString()
  return {
    hadInstall: true,
    nextUrl: `${loc.pathname}${query ? `?${query}` : ''}${loc.hash}`,
  }
}

export function useInstallApp() {
  const [installed, setInstalled] = useState<boolean>(() => isStandaloneApp())
  const [toast, setToast] = useState<ToastState>(null)
  const confirmedRef = useRef<boolean>(false)
  const timerRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const showMessage = useCallback((message: string) => {
    clearTimer()
    setToast({ kind: 'message', message })
    timerRef.current = window.setTimeout(() => {
      setToast(null)
      timerRef.current = null
    }, 4500)
  }, [clearTimer])

  const dismissToast = useCallback(() => {
    clearTimer()
    setToast(null)
  }, [clearTimer])

  const openInstallBar = useCallback(() => {
    clearTimer()
    if (isStandaloneApp()) {
      setInstalled(true)
      showMessage(INSTALL_MESSAGES.alreadyInstalled)
      return
    }
    setToast({ kind: 'prompt', message: INSTALL_MESSAGES.prompt })
  }, [clearTimer, showMessage])

  const triggerInstall = useCallback(async () => {
    if (isStandaloneApp()) {
      setInstalled(true)
      showMessage(INSTALL_MESSAGES.alreadyInstalled)
      return
    }

    const promptEvent = window.__studySphereInstallPrompt ?? null
    if (!promptEvent) {
      const msg = resolveInstallMessage({ standalone: false, outcome: 'unavailable' })
      if (msg) showMessage(msg)
      return
    }

    try {
      await promptEvent.prompt()
      const { outcome } = await promptEvent.userChoice
      window.__studySphereInstallPrompt = null
      if (outcome === 'accepted') {
        window.__studySphereInstalled = true
        setInstalled(true)
        if (!confirmedRef.current) {
          confirmedRef.current = true
          const msg = resolveInstallMessage({ standalone: false, outcome: 'accepted' })
          if (msg) showMessage(msg)
        } else {
          dismissToast()
        }
      } else {
        dismissToast()
      }
    } catch {
      window.__studySphereInstallPrompt = null
      const msg = resolveInstallMessage({ standalone: false, outcome: 'error' })
      if (msg) showMessage(msg)
    }
  }, [dismissToast, showMessage])

  useEffect(() => {
    const { hadInstall, nextUrl } = stripInstallQueryParam(window.location)
    if (hadInstall) {
      window.history.replaceState(null, '', nextUrl)
      setToast({ kind: 'prompt', message: INSTALL_MESSAGES.prompt })
    }
  }, [])

  useEffect(() => {
    const syncStandalone = () => setInstalled(isStandaloneApp())
    const onAppInstalled = () => {
      setInstalled(true)
      if (!confirmedRef.current) {
        confirmedRef.current = true
        showMessage(INSTALL_MESSAGES.installed)
      }
    }

    const standaloneQuery = window.matchMedia?.('(display-mode: standalone)')
    const fullscreenQuery = window.matchMedia?.('(display-mode: fullscreen)')
    standaloneQuery?.addEventListener?.('change', syncStandalone)
    fullscreenQuery?.addEventListener?.('change', syncStandalone)
    window.addEventListener('studysphere:appinstalled', onAppInstalled)

    return () => {
      clearTimer()
      standaloneQuery?.removeEventListener?.('change', syncStandalone)
      fullscreenQuery?.removeEventListener?.('change', syncStandalone)
      window.removeEventListener('studysphere:appinstalled', onAppInstalled)
    }
  }, [clearTimer, showMessage])

  return { installed, toast, openInstallBar, triggerInstall, dismissToast }
}
