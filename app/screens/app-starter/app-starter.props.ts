import { Ref } from 'react'

export interface IntroScreenRef {
  updateInitStatus: (statusLabel: string) => void
  checkForUpdate: () => void
}

export default interface IntroScreenProps {
  ref: Ref<IntroScreenRef>
  onFinished?: () => void
  onRendered?: () => void
}
