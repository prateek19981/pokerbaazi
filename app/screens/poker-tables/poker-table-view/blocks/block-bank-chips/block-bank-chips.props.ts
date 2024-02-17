import { Ref } from 'react'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { PlayerPoints, StaticPoint } from '../../import/use-game-points'
import Animated, { AnimateStyle, SharedValue } from 'react-native-reanimated'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'
import { AnimationConfig, RANDOM, SoundType } from '@utils'
import { StyleProp, ViewStyle } from 'react-native'

export interface BlockBankWinRef {
  timeline: SharedValue<number>
  position: SharedValue<{ x: number, y: number, reverse: boolean, active: boolean }>
}

export interface BlockBankWinProps {
  ref?: Ref<BlockBankWinRef>,
  bank: StaticPoint,
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export enum ChipType {
  Default = "image_chip_default",
  Blue = "image_chip_blue",
  Maroon = "image_chip_maroon",
  Green = "image_chip_green",
  Purple = "image_chip_purple",
  Yellow = "image_chip_yellow"
}

export enum BlockBankChipVisibilityAnimationType {
  Default = 'default',
  Move = 'move',
}

export interface BlockBankChipVars {
  positionX: SharedValue<number>,
  positionY: SharedValue<number>,
  visibilityProgress: SharedValue<number>,
  visibilityType: SharedValue<BlockBankChipVisibilityAnimationType>,
}

export interface BlockBankChipRef {
  reset: () => void,
  getVariables?: () => BlockBankChipVars,
  getPosition?: () => StaticPoint
  setPosition?:(point: StaticPoint, animationConfig?: AnimationConfig) => Promise<void>
  getVisibility?: () => boolean
  setVisibility?: (value: number | boolean, animationConfig?: AnimationConfig, animationType?: BlockBankChipVisibilityAnimationType) => Promise<void>
  getType: () => ChipType,
  setType: (chip: ChipType | typeof RANDOM) => void,
  getAmount: () => string
  setAmount: (amount: string, reset?: boolean) => void
}

export interface BlockBankChipProps {
  ref?: Ref<BlockBankChipRef>,
  type?: ChipType
  visibility?: boolean
  amount?: number,
  position?: StaticPoint
  supportAmount?: boolean,
  style?: StyleProp<AnimateStyle<StyleProp<ViewStyle>>>
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onPressHandler?: () => void
}

export interface Seat {
  seatId: number
  amount: number | string
}

export interface BlockBankChipsRef {
  winChips: (animate: boolean, seats: Seat[], play: FunctionType, soundName: SoundType) => Promise<void>
  collectChips: (seats: { seatId: number}[]) => void
  updatePotsAmounts: (
    animate: boolean,
    amounts: { potsRit: Array<number | string>; pots: Array<number | string> },
    normalize: (value: string | number) => string
  ) => Promise<void>
  updateTotalPotAmount: (totalPotAmount: string) => void
  reset: () => void
}

export interface BlockBankChipsProps {
  ref?: Ref<BlockBankChipsRef>
  duration: DURATION_TYPE
  points: PlayerPoints,
  blocksNotInitialized: Animated.SharedValue<boolean>,
  table: PokerTableView | PokerTableViewNew
}

export interface BlockBankChipsInternalChips extends BlockBankChipRef {
  row: number
  section: number
  column: any
  zIndex: number
}

export const getChipType = (index: number) => {
  switch (index % 7) {
    case 0:
      return ChipType.Default
    case 1:
      return ChipType.Blue
    case 2:
      return ChipType.Purple
    case 3:
      return ChipType.Green
    case 4:
      return ChipType.Maroon
    case 5:
      return ChipType.Yellow
    case 6:
      return ChipType.Default
    default:
      return ChipType.Default
  }
}
