import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { Animated, Text, View } from 'react-native'
import { Carousel, Pagination } from '../components'
import styles, { mainCarousel, tinyCarousel } from '../screens/tests-screen/tests-screen.styles'
import device from '../utils/device'

declare const module

const tinyCarouselData = ['lottie-1', 'lottie-2', 'lottie-3']
const mainCarouselData = ['cash-games', 'tournaments', 'open-face', 'freerolls', 'sit-and-go']

const _renderMainItem = ({ item, animatedValue, index, itemHeight }) => {
  const transform = [
    {
      scale: animatedValue.interpolate({
        inputRange: [index - 1, index, index + 1],
        outputRange: [0.75, 1, 0.75],
        extrapolate: 'clamp',
      }),
    },
  ]

  return (
    <Animated.View style={{ transform }}>
      <View style={styles.MainItem}>
        <Text style={styles.Text}>{index}</Text>
      </View>
    </Animated.View>
  )
}

const _renderTinyItem = ({ index }) => (
  <View style={styles.TinyItem}>
    <Text style={styles.Text}>{index}</Text>
  </View>
)

const _renderTinyPagination = ({ data, animatedValue }) => (
  <Pagination animatedValue={animatedValue} total={data.length} />
)

const mainCarouselStyles = {
  paddingTop: 5,
  paddingLeft: (device.screenWidth - mainCarousel.itemWidth) / 2,
  paddingRight: (device.screenWidth - mainCarousel.itemWidth) / 2,
}
storiesOf('Carousal Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Carousal Story', () => (
    <Story>
      <UseCase text="Should display a <Text> component">
        <Carousel
          height={tinyCarousel.height}
          width={tinyCarousel.width}
          itemWidth={tinyCarousel.width}
          data={tinyCarouselData}
          renderItem={_renderTinyItem}
          renderPagination={_renderTinyPagination}
        />

        <Carousel
          height={mainCarousel.height}
          width={mainCarousel.width}
          itemWidth={mainCarousel.itemWidth}
          initialIndex={1}
          data={mainCarouselData}
          contentContainerStyle={mainCarouselStyles}
          autoplay
          loop
          interval={4000}
          renderItem={_renderMainItem}
        />
      </UseCase>
    </Story>
  ))
