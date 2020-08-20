import { ViewStyle, Animated } from 'react-native'

enum CardSide {
  front,
  back,
}

export interface CardViewProps {
  size?: number |{
    width: number,
    height: number
  },
  name?: string
  value?: string
  suit?: string
  back?: boolean
  zoom?: number
  side?: CardSide
  flipped?: boolean
  rank?: string
}

export type CardType = "flop" | "turn" | "river";

export interface CardProps extends CardViewProps {
  height: number,
  width: number,
  translateZValue: number,
  perspective: number,
  scaleRatio: number,
  animatedValue: Animated.Value,
  style: ViewStyle | Record<string, any>,
  type: CardType
}
