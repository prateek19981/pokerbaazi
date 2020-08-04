import { Animated, FlatListProps as FlatListPropsRN } from 'react-native'

export interface AnimatedFlatListProps extends FlatListPropsRN<any> {
  data: any
  shouldAnimate: boolean
  isEmptyList: boolean
  layoutMargin: number
  itemHeight: number
  scrollPosition: Animated.Value
}
