/// <reference types="vite/client" />

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform?: string }>
}

interface Window {
  __studySphereInstallPrompt?: BeforeInstallPromptEvent | null
  __studySphereInstalled?: boolean
}
