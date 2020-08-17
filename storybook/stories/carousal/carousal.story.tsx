import * as React from 'react'
import { useCallback } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Animated, StyleSheet, Text, View } from 'react-native'
import { colors } from '@app/theme'
import { Carousel, Pagination } from '@app/components'
import { Device } from '@app/utils'

declare const module

const tinyCarouselConfig = {
  data: ['lottie-1', 'lottie-2', 'lottie-3'],
  width: Device.screenWidth - 80,
}
const mainCarousalConfig = {
  data: ['cash-games', 'tournaments', 'open-face', 'freerolls', 'sit-and-go'],
  width: Device.screenWidth * 0.73,
}
const styles = StyleSheet.create({
  TinyCarousalItemStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 40,
    paddingVertical: 10,
    width: tinyCarouselConfig.width,
    height: 120,
    backgroundColor: colors.palette.orange,
  },

  MainCarousalItemStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 10,
    width: mainCarousalConfig.width,
    height: 400,
    backgroundColor: colors.palette.grey,
  },
})

storiesOf('Poker Story', module).add('Carousal', () => {
  const renderTinyPagination = useCallback(
    ({ data, animatedValue }) => <Pagination animatedValue={animatedValue} total={data.length} />,
    [],
  )
  const renderTinyItem = useCallback(
    ({ item }) => (
      <View style={styles.TinyCarousalItemStyle}>
        <Text>{item}</Text>
      </View>
    ),
    [],
  )

  const renderMainItem = useCallback(({ animatedValue, index }) => {
    const transform = [
      {
        scale: animatedValue.interpolate({
          inputRange: [index - 1, index, index + 1],
          outputRange: [0.75, 1, 0.75],
          extrapolate: 'clamp',
        }),
      },
      {
        translateX: animatedValue.interpolate({
          inputRange: [index - 1, index, index + 1],
          outputRange: [-50, 0, 50],
          extrapolate: 'clamp',
        }),
      },
    ]

    return (
      <Animated.View
        style={[styles.MainCarousalItemStyle, { transform }]}
      />
    )
  }, [])

  return (
    <Story>
      <UseCase text="Tiny Carousel" style={{ paddingStart: 0 }}>
        <Carousel
          width={Device.screenWidth}
          itemWidth={Device.screenWidth}
          data={tinyCarouselConfig.data}
          renderItem={renderTinyItem}
          renderPagination={renderTinyPagination}
        />
      </UseCase>
      <UseCase text="Main Carousel" style={{ paddingStart: 0 }}>
        <Carousel
          width={Device.screenWidth}
          itemWidth={mainCarousalConfig.width}
          data={mainCarousalConfig.data}
          contentContainerStyle={{ paddingHorizontal: (Device.screenWidth - mainCarousalConfig.width) / 2 }}
          autoplay={true}
          loop
          interval={5000}
          renderItem={renderMainItem}
        />
      </UseCase>
    </Story>
  )
})
