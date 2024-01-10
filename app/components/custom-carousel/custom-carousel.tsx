import { Animated, FlatList, ListRenderItem, View, ViewStyle } from 'react-native'
import React, { useRef, useState } from 'react'
import { styles } from './custom-carousel.styles'
import { Device } from '@utils'

interface CustomCarouselProps {
  data: Array<any>
  renderItem: ListRenderItem<any>
  dotStyle?: ViewStyle
  activeDotColor?: any
  inactiveDotColor?: any
  paginationContainerStyle?: ViewStyle
  indicatorStyle?: ViewStyle
  activeOpacity?: number
  inactiveOpacity?: number
}

interface PaginationProps {
  data: Array<any>
  scrollX: any
  currentIndex: number
  dotStyle?: ViewStyle
  activeDotColor?: any
  inactiveDotColor?: any
  paginationContainerStyle?: ViewStyle
  activeOpacity?: number
  inactiveOpacity?: number
}

const Pagination = (props: PaginationProps) => {
  const {
    data = [],
    scrollX,
    currentIndex,
    dotStyle = {},
    activeDotColor = '',
    inactiveDotColor = '',
    paginationContainerStyle = {},
  } = props
  const width = Device.screenWidth
  return (
    <View style={[styles.PaginationContainer, paginationContainerStyle]}>
      {data.map((_, idx) => {
        const inputRange = [(idx - 1) * width, idx * width, (idx + 1) * width]
        const dotWidth = scrollX.interpolate({
          inputRange,
          outputRange: [8, 18, 8],
          extrapolate: 'clamp',
        })
        const backgroundColor = scrollX.interpolate({
          inputRange,
          outputRange: activeDotColor && inactiveDotColor ? [inactiveDotColor, activeDotColor, inactiveDotColor] : ['#ccc', '#000', '#ccc'],
          extrapolate: 'clamp',
        })
        return (
          <Animated.View
            key={idx.toString()}
            style={[currentIndex === idx ? styles.ActiveDotStyle : styles.InactiveDotStyle, { width: dotWidth, backgroundColor }, dotStyle]}
          />
        )
      })}
    </View>
  ) }

export const CustomCarousel = ({ data, renderItem, dotStyle, activeDotColor, activeOpacity, inactiveOpacity, inactiveDotColor, paginationContainerStyle }: CustomCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollX = useRef(new Animated.Value(0)).current
  const handleOnScroll = (event: any) => {
    Animated.event(
      [
        {
          nativeEvent: {
            contentOffset: {
              x: scrollX,
            },
          },
        },
      ],
      {
        useNativeDriver: false,
      },
    )(event)
  }

  const handleOnViewableItemsChanged = useRef(({ viewableItems }) => {
    setActiveIndex(viewableItems?.[0].activeIndex)
  }).current

  return (
    <>
      <FlatList
        data={data}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        snapToAlignment="center"
        showsHorizontalScrollIndicator={false}
        onScroll={handleOnScroll}
        onViewableItemsChanged={handleOnViewableItemsChanged}
      />
      <Pagination
        currentIndex={activeIndex}
        dotStyle={dotStyle}
        inactiveDotColor={inactiveDotColor}
        activeDotColor={activeDotColor}
        data={data}
        paginationContainerStyle={paginationContainerStyle}
        activeOpacity={activeOpacity}
        inactiveOpacity={inactiveOpacity}
        scrollX={scrollX} />
    </>
  )
}
