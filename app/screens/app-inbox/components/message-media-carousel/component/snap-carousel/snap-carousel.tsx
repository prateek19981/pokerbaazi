import { useSharedValue } from 'react-native-reanimated'
import React from 'react'

import Carousel from 'react-native-snap-carousel'
import Pagination from '../../../../../../components/carousel-reanimated/tiny-carousel-reanimated/pagination/pagination/pagination'
import { Device } from '@utils'
import { ViewStyle } from 'react-native'

interface Props {
  data: any[]
  autoPlayInterval?: number
  renderCarouselItem: any
  paginationStyle?: ViewStyle
  paginationActiveColor?: string
  paginationInactiveColor?: string
  paginationActiveOpacity?: number
  paginationInactiveOpacity?: number
  paginationDotStyle?: ViewStyle
  paginationDotActiveScale?: number
  paginationDotInactiveScale?: number
}
export const SnapCarousel = (props: Props) => {
  const progressValue = useSharedValue<number>(0)
  const {
    data,
    autoPlayInterval = 2000,
    renderCarouselItem,
    paginationInactiveColor,
    paginationActiveColor,
    paginationInactiveOpacity = 0.2,
    paginationDotStyle = {},
    paginationDotActiveScale = 1.5,
    paginationDotInactiveScale = 0.9,
  } = props
  return (
    <>
      <Carousel
        autoplay
        loop
        vertical={false}
        autoplayInterval={autoPlayInterval}
        autoplayDelay={0}
        itemHeight={300}
        itemWidth={Device.screenWidth}
        sliderWidth={Device.screenWidth}
        data={data}
        renderItem={renderCarouselItem}
        onSnapToItem={(value) => {
          progressValue.value = value
        }}
      />
      {data.length && progressValue ? (
        <Pagination
          progressValue={progressValue}
          length={data.length}
          dotStyle={paginationDotStyle}
          activeScaleSize={paginationDotActiveScale}
          inactiveScaleSize={paginationDotInactiveScale}
          inactiveOpacity={paginationInactiveOpacity}
          activeColor={paginationActiveColor}
          inactiveColor={paginationInactiveColor}
        />
      ) : null}
    </>
  )
}
