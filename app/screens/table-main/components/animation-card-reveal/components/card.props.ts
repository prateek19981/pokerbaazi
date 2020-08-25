import { ViewStyle, Animated } from 'react-native'

export interface CardViewProps {
  card?: string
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
