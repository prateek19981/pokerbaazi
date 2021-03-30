import { Ref } from 'react'

export interface IntroScreenRef {
  updateInitStatus: (statusLabel: string) => void
  checkForUpdate: () => Promise<boolean>
  fadeLogo: () => void
  disconnect: () => void
}

export default interface IntroScreenProps {
  ref: Ref<IntroScreenRef>
  onFinished?: () => void
  onRendered?: () => void
}
