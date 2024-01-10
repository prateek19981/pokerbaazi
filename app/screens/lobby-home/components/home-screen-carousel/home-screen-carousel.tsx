import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

import { CarouselRenderItem, ReanimatedCarousel } from '@components'
import { Device } from '@utils'

import { styles } from './home-screen-carousel.styles'

interface PaginationProps {
  data: ObjectType[]
}

const Pagination = forwardRef((props:PaginationProps, ref) => {
  const { data } = props

  const [activeIndex, setActiveIndex] = useState(0)

  useImperativeHandle(ref, () => ({ setActiveIndex }))

  return (
    <View style={styles.PaginationContainer}>
      {data.map((_: ObjectType, index: number) => (
        <View key={index} style={ activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </View>
  )
})

interface HomeCarouselProps {
  data: ObjectType
  renderItem: CarouselRenderItem<ObjectType>
}

export const HomeScreenCarousel = (props: HomeCarouselProps) => {
  const { data, renderItem } = props

  const paginationRef = useRef(null)

  const isFocused = useIsFocused()

  const heightWidthRatio = (data.itemHeight && data.itemWidth) ? (data.itemHeight / data.itemWidth) : (834 / 1080)

  const width = Device.screenWidth
  const height = width * heightWidthRatio
  const autoPlayInterval = data.autoPlayInterval ?? 2000
  const autoPlay = data.autoPlay ?? true

  const onSnapToItem = useRef((index: number) => paginationRef.current?.setActiveIndex(index)).current

  return (
    <View style={{ height }}>
      <ReanimatedCarousel
        loop={autoPlay}
        width={width}
        autoPlay={autoPlay && isFocused}
        data={data?.items || []}
        renderItem={renderItem}
        onSnapToItem={onSnapToItem}
        autoPlayInterval={autoPlayInterval}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
      />
      <Pagination ref={paginationRef} data={data.items || []} />
    </View>
  )
}
