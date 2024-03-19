import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'
import { SoundType } from '@utils'

export enum ChipType {
  Default = "image_chip_default",
  Blue = "image_chip_blue",
  Maroon = "image_chip_maroon",
  Green = "image_chip_green",
  Purple = "image_chip_purple",
  Yellow = "image_chip_yellow"
}

export interface BlockBankChipsRef {
  winChips: (animate: boolean, winnerSeatIds: number[], play: FunctionType, soundName: SoundType) => Promise<void>
  updatePotsAmounts: (pots: string[]) => void
  updateTotalPotAmount: (totalPotAmount: string) => void
  reset: () => void
}

export interface BlockBankChipsProps {
  ref: Ref<BlockBankChipsRef>
  points: PlayerPoints,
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
