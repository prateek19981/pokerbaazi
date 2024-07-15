import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

import { CarouselRenderItem, ReanimatedCarousel } from '@components'
import { Device } from '@utils'

import { styles } from './home-screen-carousel.styles'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { HOME_SECTIONS } from '@constants'

interface PaginationProps {
  section: ObjectType
}

const Pagination = forwardRef((props:PaginationProps, ref) => {
  const { section } = props

  const data = section?.items || []

  const [activeIndex, setActiveIndex] = useState(0)

  useImperativeHandle(ref, () => ({ setActiveIndex }))

  return (
    <View style={[styles.PaginationContainer, section.paginationContainerStyle]}>
      {data.map((_: ObjectType, index: number) => (
        <View key={index} style={ activeIndex === index ? [styles.PaginationActiveDot, section.paginationActiveDotStyle] : [styles.PaginationInActiveDot, section.paginationInActiveDotStyle]} />
      ))}
    </View>
  )
})

interface HomeCarouselProps {
  section: ObjectType
  renderItem: CarouselRenderItem<ObjectType>
  scrollY?: SharedValue<number>
}

export const HomeScreenCarousel = (props: HomeCarouselProps) => {
  const { section, renderItem, scrollY } = props

  const paginationRef = useRef(null)
  const currentActiveIndex = useRef(0)

  const isFocused = useIsFocused()

  const isAnimated = section.key === HOME_SECTIONS.HOME_BANNERS
  const CarouselContainer = isAnimated ? Reanimated.View : View

  const heightWidthRatio = (section.itemHeight && section.itemWidth) ? (section.itemHeight / section.itemWidth) : (834 / 1080)

  const width = Device.screenWidth
  const height = width * heightWidthRatio
  const autoPlayInterval = section.autoPlayInterval ?? 2000
  const autoPlay = section.autoPlay ?? true
  const isPagination =  section.items?.length > 1

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const carouselContainerStyle = isAnimated && scrollY ? useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [-height, 0, height], [-height / 2, 0, height * 0.75], Extrapolation.CLAMP)
    const scale = interpolate(scrollY.value, [-height, 0, height], [2, 1, 1], Extrapolation.CLAMP)
    return { transform: [{ translateY }, { scale }], height }
  }, [height]) : { height: height + (isPagination ? 10 : 0) }

  const onProgressChange = useRef((_: number, absoluteProgress:number) => {
    const newActiveIndex = Math.round(absoluteProgress) % section.items.length
    if (newActiveIndex !== currentActiveIndex.current) {
      currentActiveIndex.current = newActiveIndex
      paginationRef.current?.setActiveIndex(newActiveIndex)
    }
  }).current

  return (
    <CarouselContainer style={carouselContainerStyle}>
      <ReanimatedCarousel
        loop={autoPlay}
        width={width}
        autoPlay={autoPlay && isFocused}
        data={section.items || []}
        renderItem={renderItem}
        autoPlayInterval={autoPlayInterval}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
        onProgressChange={onProgressChange}
      />
      {isPagination ? <Pagination ref={paginationRef} section={section} /> : null}
    </CarouselContainer>
  )
}
