import { Animated, ViewStyle } from 'react-native'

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
  animatedValue: Animated.Value | Animated.AnimatedInterpolation,
  style?: ViewStyle | Record<string, any>,
  shadow: ViewStyle | Record<string, any>,
  type: CardType,
  cardRef: any
  supportHighlight?: boolean
}
