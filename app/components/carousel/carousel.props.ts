import React from 'react'
import { ViewStyle, Animated } from 'react-native'

export interface BaseParams {
  /**
   * Animated.Value which contains current index value
   * and should be used for animation of items.
   */
  animatedIndex: Animated.AnimatedInterpolation

  /**
   * Width of carousel item.
   */
  itemWidth: number
}

export interface RenderItemParams extends BaseParams {

  /**
   * Current item
   */
  item: object

  /**
   * Index which is focused
   */
  index: number
}

export interface RenderPaginationParams extends BaseParams {
  /**
   * List of items which  should  be rendered in carousel
   */
  data: any[]
}

export interface CarouselProps {
  /**
   * Width of carousel container.
   */
  width: number

  height?: number

  /**
   * Width of carousel item.
   */
  itemWidth: number

  /**
   * Index of item which show initially.
   */
  initialIndex?: number

  /**
   * List of items which  should  be rendered in carousel
   */
  data: any[]

  /**
   * Function which should be used for rendering item
   */
  renderItem: (params: RenderItemParams) => React.ReactNodeArray | React.ReactNode

  /**
   * Function which used for rendering a pagination
   */
  renderPagination?: (params: RenderPaginationParams) => React.ReactNodeArray | React.ReactNode

  /**
   * Style of root container
   */
  style?: ViewStyle

  /**
   * Style of content container
   */
  contentContainerStyle?: ViewStyle

  /**
   * Shows does carousel  should autoplay
   */
  autoplay?: boolean

  /**
   * Interval of time when carousel should change slide, work just with autoplay
   */
  interval?: number

  /**
   * Shows does carousel should be looped
   */
  loop?: boolean

  /**
   * Make inactive card clickable
   */
  inactiveClickable?: boolean

  /**
   * Disable scroll
   */
  disableScroll?: boolean

}
