import React from 'react'
import { Animated, ViewStyle } from 'react-native'

export interface RenderItemParams {
  item: object
  animatedValue: Animated.AnimatedInterpolation
  index: number
  itemWidth: number
  height: number
}

export interface RenderPaginationParams {
  animatedValue: Animated.AnimatedInterpolation
  itemWidth: number
  height: number
  data: any[]
}

export interface CarouselProps {
  width: number
  height: number
  itemWidth: number
  initialIndex: number
  data: any[]
  renderItem: (params: RenderItemParams) => React.ReactNodeArray | React.ReactNode
  renderPagination?: (params: RenderPaginationParams) => React.ReactNodeArray | React.ReactNode

  containerStyle?: ViewStyle

  // autoplay props
  autoplay?: boolean
  interval?: number
  loop?: boolean
}
