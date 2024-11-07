import { ImageType } from '@assets'
import { PokerTableType } from '@models'

export interface RitActionButtonData {
  name: string
  image: ImageType
}

export interface ActionButtonProps {
  type: string
  duration: number
}

export interface PokerModalRITActionRef {
  show: (params: ActionButtonProps) => void
  hide: () => void
}

export interface ActionConfig {
  visible: boolean
  duration: number
}

export interface RitActionData {
  visible: boolean
  duration: number
  lastAction: number
  buttons: number[]
}

export interface RitShowAction {
  duration: number
  ritOptions: number[]
}

export interface RitActionRef {
  show: (buttons: number[], duration: number, lastAction: number) => void
  hide: () => void
}

export interface RitActionProps {
  table: PokerTableType
}

export interface RitTimerRefProps {
  start: (duration: number, hide: () => void) => void
  stop: () => void
}

export interface RitActionButtonProps {
  actionData: RitActionData
  onPress: (id: number, isAcceptReject?: boolean) => void
  onHide: () => void
}
