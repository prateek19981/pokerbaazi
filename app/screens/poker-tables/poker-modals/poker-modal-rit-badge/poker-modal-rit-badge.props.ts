export interface RitBadgeProps {
  type: string
}

export interface PokerModalRitBadgeProps {
  show: (params: RitBadgeProps) => void
  hide: () => void
}

export enum RITType {
  RIT = 'RIT',
  RIT_2_1 = 'RIT2+1'
}

export interface AnimationConfig {
  type: RITType
  visible: boolean
}

export interface RitAnimationRef {
  show: (params: RITType) => void
  hide: () => void
}

export interface RitAnimationBadgeProps {
  type: RITType
  onHide: () => void
}