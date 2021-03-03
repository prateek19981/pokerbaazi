import { PlayerPoints } from '../../import/use-game-points'
import { Animated } from 'react-native'
import { BlocksCommonValues } from '../../import/use-game-blocks'

export interface BlockEmojiProps {
  points: PlayerPoints
  emojiRef: any
  lottieRef: any
  onPress: (seatId: number) => void
  blocksCommonValues: BlocksCommonValues
}

export interface EmojiProps {
  point: { x: Animated.Value; y: Animated.Value } | any
  seatId: number
  onPressEmoji: (seatId: number) => void
  userSeated: Animated.Value
}

export interface EmojiRef {
  current: {}
  setEmojiId: (emojiId: number) => void
}

export interface BlockEmojiRef {
  show: (seatId: number, index: number, selfEmoji: boolean) => void
  hide: (index: number) => void
}
