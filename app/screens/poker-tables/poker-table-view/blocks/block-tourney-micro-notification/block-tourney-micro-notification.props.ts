import { ImageStyle, StyleProp, ViewStyle } from 'react-native'

import { getImage } from '@assets'
import { CustomImageSource } from '@components'
import { TourneyMicroNotificationType } from '@constants'
import { getFormattedPrize } from '@utils'
import { GradientBorderColor, GradientColors, IconSize, TitleGradientColor } from './block-tourney-micro-notification.styles'
import { TOURNAMENT_PRIZE_TYPE } from '@services'
import { translate } from '@translate'

export interface MicroNotificationData {
  avatarId?: number
  username?: string
  rank?: number
  price?: number
  prizeType?: TOURNAMENT_PRIZE_TYPE
}

export interface ConfigType {
  visible: boolean
  type: TourneyMicroNotificationType
  data: MicroNotificationData
}

export const AnimateSize = {
  PLACES_LEFT_FOR_ITM: [35, 35, 0],
  RANK_DOWN: [-120, -120, -64, -64, 0, 70],
  RANK_UP: [110, 110, 70, 70, 0, -70],
  NOTIFICATION_OPACITY: [0, 1, 1, 1, 1, 1],
  NOTIFICATION_TRANSLATE: [350, 350, 0, 0, 0, 0],
  ICON_SCALE: [0, 1, 1],
  DEFAULT: [45, 45, 5]
}
export const AnimateSequence = {
  SHORT: [0, 1, 2],
  LONG: [0, 1, 2, 3, 4, 5]
}

export const GradientCord = {
  PAY_JUMP_START: { x: 0, y: 1 },
  DEFAULT_START: { x: 0, y: 0 },
  DEFAULT_END: { x: 1, y: 1 }
}

export const InitConfig = {
  SORT_VALUE: 2,
  LONG_VALUE: 5,
  SHORT_DURATION: 600,
  LONG_DURATION: 1500
}

export const MAX_POINTS = 10
export const SCALE_POINTS = 2
export const SCALE = [1, 0.9, 0.8]
export const ITM_COINS = [0, 1, 2]

export interface BlockTourneyMicroNotificationRef {
  show: (type: TourneyMicroNotificationType, data: MicroNotificationData, duration: number) => void
}

const getIcon = (type: TourneyMicroNotificationType): CustomImageSource | undefined => {
  switch (type) {
    case TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM:
      return getImage('micro_interaction_itm_image')
    case TourneyMicroNotificationType.RANK_UP:
      return getImage('micro_interaction_rank_up_image')
    case TourneyMicroNotificationType.TOP_TEN_RANK:
      return getImage('micro_interaction_rank_up_image')
    case TourneyMicroNotificationType.RANK_DOWN:
      return getImage('micro_interaction_rank_down_image')
    case TourneyMicroNotificationType.PAY_JUMP:
      return getImage('micro_interaction_coin_image')
    case TourneyMicroNotificationType.PAY_JUMP_TICKET:
      return getImage('tournament_icon_satellite')
    case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
      return getImage('micro_interaction_coin_image')
    case TourneyMicroNotificationType.LATE_REG_FINISHED:
      return getImage('micro_interaction_coin_image')
    default:
      return undefined
  }
}

interface INotificationText {
  title: string
  desc: string
  iconImage?: CustomImageSource | null | undefined
}

const getNotificationText = (
  type: TourneyMicroNotificationType,
  values?: { username?: string; rank?: number; price?: number; prizeType?: TOURNAMENT_PRIZE_TYPE }
): INotificationText => {
  const { username = '', rank = 0, price = 0, prizeType = TOURNAMENT_PRIZE_TYPE.MONEY } = values || {}
  switch (type) {
    case TourneyMicroNotificationType.STAR_PLAYER_JOINED:
      return { title: username, desc: 'joined this tournament' }
    case TourneyMicroNotificationType.CHIP_LEADER_CHANGED:
      return { title: username, desc: 'is new chip leader' }
    case TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM:
      return { title: `${rank} ${rank > 1 ? 'Places' : 'Place'}`, desc: 'Left for ITM' }
    case TourneyMicroNotificationType.PAY_JUMP:
      return { title: `${getFormattedPrize(price, prizeType, false, true)}`, desc: 'Next payout level unlocked!' }
    case TourneyMicroNotificationType.PAY_JUMP_TICKET:
      return { title: translate('tourney.ticket'), desc: 'Next payout level unlocked!', iconImage: getImage('tournament_icon_satellite') }
    case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
      return { title: 'In The Money', desc: 'No more sweating the bubble' }
    case TourneyMicroNotificationType.RANK_UP:
      return { title: `${rank} RANKS`, desc: 'You just moved up' }
    case TourneyMicroNotificationType.RANK_DOWN:
      return { title: `${rank} RANKS`, desc: 'You just moved down' }
    case TourneyMicroNotificationType.TOP_TEN_RANK:
      return { title: 'TOP 10 RANKS', desc: 'You just moved to' }
    case TourneyMicroNotificationType.LATE_REG_FINISHED:
      return { title: 'Final payouts are ready', desc: 'Late reg. closed' }
    default:
      return { title: '', desc: '' }
  }
}

const getBorderStyle = (type: TourneyMicroNotificationType): StyleProp<ViewStyle> => {
  switch (type) {
    case TourneyMicroNotificationType.PAY_JUMP:
    case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
    case TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM:
    case TourneyMicroNotificationType.LATE_REG_FINISHED:
      return GradientBorderColor.PAY_JUMP
    case TourneyMicroNotificationType.RANK_DOWN:
      return GradientBorderColor.RANK_DOWN
    case TourneyMicroNotificationType.RANK_UP:
      return GradientBorderColor.RANK_UP
    case TourneyMicroNotificationType.TOP_TEN_RANK:
      return GradientBorderColor.RANK_UP
    default:
      return {}
  }
}

const getGradientColors = (type: TourneyMicroNotificationType): string[] => {
  switch (type) {
    case TourneyMicroNotificationType.PAY_JUMP:
    case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
    case TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM:
    case TourneyMicroNotificationType.LATE_REG_FINISHED:
      return GradientColors.PAY_JUMP
    case TourneyMicroNotificationType.RANK_UP:
    case TourneyMicroNotificationType.RANK_DOWN:
    case TourneyMicroNotificationType.TOP_TEN_RANK:
      return GradientColors.RANK_UP
    default:
      return GradientColors.DEFAULT
  }
}

const isRowReverse = (type: TourneyMicroNotificationType): boolean =>
  [
    TourneyMicroNotificationType.PAY_JUMP,
    TourneyMicroNotificationType.YOUR_ARE_IN_ITM,
    TourneyMicroNotificationType.LATE_REG_FINISHED,
    TourneyMicroNotificationType.RANK_UP,
    TourneyMicroNotificationType.TOP_TEN_RANK,
    TourneyMicroNotificationType.RANK_DOWN
  ].includes(type)

const getIconGradientEndCods = (type: TourneyMicroNotificationType): { x: number; y: number } => {
  switch (type) {
    case TourneyMicroNotificationType.PAY_JUMP:
    case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
    case TourneyMicroNotificationType.LATE_REG_FINISHED:
      return GradientCord.PAY_JUMP_START
    default:
      return GradientCord.DEFAULT_START
  }
}

const getTitleGradientColors = (type: TourneyMicroNotificationType): string[] => {
  switch (type) {
    case TourneyMicroNotificationType.RANK_DOWN:
      return TitleGradientColor.RANK_DOWN
    case TourneyMicroNotificationType.RANK_UP:
    case TourneyMicroNotificationType.TOP_TEN_RANK:
      return TitleGradientColor.RANK_UP
    default:
      return TitleGradientColor.DEFAULT
  }
}

const getIconSizeStyle = (type: TourneyMicroNotificationType, isRankChange: boolean): StyleProp<ImageStyle> => {
  switch (type) {
    case TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM:
      return IconSize.ITM
    case TourneyMicroNotificationType.PAY_JUMP_TICKET:
      return IconSize.TICKET
    case TourneyMicroNotificationType.PAY_JUMP:
    case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
    case TourneyMicroNotificationType.LATE_REG_FINISHED:
      return IconSize.COIN
    default:
      return isRankChange ? IconSize.ARROW : {}
  }
}

interface INotificationProperties {
  gradientColors: string[]
  borderStyle: StyleProp<ViewStyle>
  content: INotificationText
  iconGradientEndCods: { x: number; y: number }
  icon: CustomImageSource | undefined
  isRowReverse: boolean
  isChipLeader: boolean
  isRankChange: boolean
  isAnimatedIcon: boolean
  titleGradientColors: string[]
  iconSizeStyle: StyleProp<ImageStyle>
}

export const getNotificationProperties = (type: TourneyMicroNotificationType, data: MicroNotificationData): INotificationProperties => {
  const { rank, username, price, prizeType } = data || {}
  const isRankChange = [
    TourneyMicroNotificationType.RANK_DOWN,
    TourneyMicroNotificationType.RANK_UP,
    TourneyMicroNotificationType.TOP_TEN_RANK
  ].includes(type)
  return {
    borderStyle: getBorderStyle(type),
    content: getNotificationText(type, { username, rank, price, prizeType }),
    icon: getIcon(type),
    gradientColors: getGradientColors(type),
    isRowReverse: isRowReverse(type),
    isChipLeader: TourneyMicroNotificationType.CHIP_LEADER_CHANGED === type,
    isRankChange,
    isAnimatedIcon: ![TourneyMicroNotificationType.CHIP_LEADER_CHANGED, TourneyMicroNotificationType.STAR_PLAYER_JOINED].includes(type),
    iconGradientEndCods: getIconGradientEndCods(type),
    titleGradientColors: getTitleGradientColors(type),
    iconSizeStyle: getIconSizeStyle(type, isRankChange)
  }
}
