import { PlayerPoints } from '../../import/use-game-points'
import { Animated } from 'react-native'

export interface BlockEmojiProps {
  points: PlayerPoints
  emojiRef: any
  lottieRef: any
}

export interface EmojiProps {
  point: { x: Animated.Value; y: Animated.Value } | any
  seatId: number
}

export interface EmojiRef {
  current: {}
  setEmojiId: (emojiId: number) => void
}

export interface BlockEmojiRef {
  show: (seatId: number, index: number, selfEmoji: boolean) => void
  hide: (index: number) => void
}
