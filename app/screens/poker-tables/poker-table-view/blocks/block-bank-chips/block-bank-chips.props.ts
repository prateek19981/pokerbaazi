import { PlayerPoints } from '../../import/use-game-points'
import { SoundType } from '@utils'

export enum ChipType {
  Default = 'image_chip_default',
  Blue = 'image_chip_blue',
  Maroon = 'image_chip_maroon',
  Green = 'image_chip_green',
  Purple = 'image_chip_purple',
  Yellow = 'image_chip_yellow',
  Golden = 'image_chip_golden',
}

export enum StackChipType {
  Default = 'image_stack_chip_default',
  Blue = 'image_stack_chip_blue',
  Maroon = 'image_stack_chip_maroon',
  Green = 'image_stack_chip_green',
  Purple = 'image_stack_chip_purple',
  Yellow = 'image_stack_chip_yellow'
}

export interface BlockBankChipsRef {
  animateSplashPot: (duration?: number) => void
  winChips: (animate: boolean, winnerSeatIds: number[], play: (soundName: string) => Promise<void>, soundName: SoundType, splashWinnerSeatIds: number[]) => void
  updatePotsAmounts: (pots: string[]) => void
  updateTotalPotAmount: (totalPotAmount: string, splashPotAmount?: string, isBombPot?: boolean) => void
  reset: () => void
  collectAnteChips: (seatIds: number[], animate?: boolean) => Promise<void>
}

export interface BlockBankChipsProps {
  points: PlayerPoints
}

export const getStackChipType = (index: number): StackChipType => {
  switch (index % 7) {
    case 0:
      return StackChipType.Default
    case 1:
      return StackChipType.Blue
    case 2:
      return StackChipType.Purple
    case 3:
      return StackChipType.Green
    case 4:
      return StackChipType.Maroon
    case 5:
      return StackChipType.Yellow
    case 6:
      return StackChipType.Default
    default:
      return StackChipType.Default
  }
}
