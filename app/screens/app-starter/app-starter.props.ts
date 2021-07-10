import { Ref } from 'react'

export interface IntroScreenRef {
  updateInitStatus: (statusLabel: string) => void
  checkForUpdate: () => Promise<any>
  checkForMaintenance: () => Promise<any>
  hide: () => void
  disconnect: () => void
}

export default interface IntroScreenProps {
  ref: Ref<IntroScreenRef>
  onFinished?: () => void
  onRendered?: () => void
  onUpdateLaterPress?: () => void
  onRetryPress: () => void
}
