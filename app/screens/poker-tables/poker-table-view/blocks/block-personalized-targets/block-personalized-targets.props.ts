import { PokerTableType } from '@models'

export interface ITargetData {
  header: string
  message: string
  achieved?: boolean
}

export const InitialTargetData: ITargetData = {
  header: '',
  message: '',
  achieved: false
}

export interface BlockPersonalizedTargetsRef {
  show: () => void
  hide: () => void
}

export interface BlockPersonalizedTargetsProps {
  table: PokerTableType
}

export interface IMilestone {
  coins: number
}

export interface IActivePersonalizedTarget {
  totalCoinsEarned: number
  totalCoinsConsumed: number
  toDate: number
  fromDate: number
  activeMilestone: IMilestone
  milestones: IMilestone[]
  targetId: number
}
