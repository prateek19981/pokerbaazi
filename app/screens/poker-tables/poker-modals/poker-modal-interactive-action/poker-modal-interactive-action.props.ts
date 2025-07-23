import { ImageType } from '@assets'
import { PokerTableType } from '@models'

export interface InteractiveActionButtonData {
  id: number
  name: string
  image?: ImageType
  action?: string
  icon?: string
  color?: string
  shadowColor?: string
}

export interface EVCashoutDetails {
  evCashoutPot: number
  evCashoutAmount: number
}

export interface InteractiveActionData {
  visible: boolean
  duration: number
  lastAction: number
  buttons: number[]
  evCashoutDetails?: EVCashoutDetails
  id: string
}

export interface InteractiveActionRef {
  show: (buttons: number[], duration: number, lastAction: number, id: string, evCashoutDetails: EVCashoutDetails) => void
  hide: (id: string) => void
}

export interface InteractiveActionProps {
  table: PokerTableType
}

export interface InteractiveTimerRefProps {
  start: (duration: number, hide: () => void) => void
  stop: () => void
}

export interface InteractiveActionButtonProps {
  actionData: InteractiveActionData
  bigBlind: number
  onPress: (id: number, actionId: string) => void
  onHide: (id: string) => void
  table: PokerTableType
}
