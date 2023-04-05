import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'

import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { CustomPressable } from '../custom-native-components'

import { INDICATOR_MARGIN, INDICATOR_SPACING, styles, WIDTH } from './shorts.styles'

interface IndicatorProps {
  playing: Animated.Value
  index: number
  width: number
}

const Indicator = (props: IndicatorProps) => {
  const { playing, index, width } = props

  const animatedStyle = useMemo(() => {
    return {
      left: -width,
      transform: [
        {
          translateX: playing.interpolate({
            inputRange: [index, index + 1],
            outputRange: [0, width],
            extrapolate: 'clamp',
          }),
        },
      ],
    }
  }, [width])

  return (
    <View style={styles.IndicatorBackground}>
      <Animated.View style={[styles.Indicator, animatedStyle]} />
    </View>
  )
}

interface ShortsProps {
  screens: any[]
  duration?: number
  onActiveIndexChanged: (index:number, screen:any) => void
}

export const Shorts = forwardRef((props:ShortsProps, ref) => {
  const { screens = [], duration = 5000, onActiveIndexChanged } = props

  const [activeIndex, setActiveIndex] = useState(0)

  const indicatorWidth = (WIDTH - INDICATOR_MARGIN - INDICATOR_SPACING) / screens.length

  const playing = useRef(new Animated.Value(0)).current
  const scrollView = useRef(null)
  const startTime = useRef(0)
  const pauseTime = useRef(0)
  const currentIndex = useRef(0)
  const timingAnimationRef = useRef<Animated.CompositeAnimation>(null)
  const indicatorsRef = useRef<View>(null)

  const start = useCallback(() => {
    if (currentIndex.current < screens.length) {
      timingAnimationRef.current = Animated.timing(playing, {
        toValue: currentIndex.current + 1,
        duration: pauseTime.current ? duration - (pauseTime.current - startTime.current) : duration,
        useNativeDriver: true,
      })

      pauseTime.current = 0
      startTime.current = Date.now()
      timingAnimationRef.current.start(({ finished }) => {
        if (finished && (currentIndex.current < screens.length - 1)) {
          currentIndex.current = currentIndex.current + 1
          setActiveIndex(currentIndex.current)
          start()
        }
      })
    }
  }, [screens.length])

  const pause = useCallback(() => {
    pauseTime.current = Date.now()
    timingAnimationRef.current?.stop()
  }, [])

  const playPrevious = useCallback(() => {
    currentIndex.current = Math.max(currentIndex.current - 1, 0)
    pauseTime.current = 0
    playing.setValue(currentIndex.current)
    setActiveIndex(currentIndex.current)
    start()
  }, [])

  const playNext = useCallback(() => {
    currentIndex.current = Math.min(currentIndex.current + 1, screens.length - 1)
    pauseTime.current = 0
    playing.setValue(currentIndex.current)
    setActiveIndex(currentIndex.current)
    start()
  }, [screens.length])

  const restartPlaying = useCallback(() => {
    currentIndex.current = 0
    playing.setValue(currentIndex.current)
    setActiveIndex(currentIndex.current)
    start()
  }, [])

  const onPress = useCallback((event) => {
    if (event.nativeEvent.locationX < WIDTH / 2) {
      if (currentIndex.current > 0) {
        playPrevious()
      }
    } else {
      if (currentIndex.current < screens.length - 1) {
        playNext()
      }
    }
  }, [screens.length])

  const onScrollEvent = useCallback((event) => {
    if (event.nativeEvent.contentOffset.x % WIDTH === 0) {
      const newIndex = (event.nativeEvent.contentOffset.x > WIDTH)
        ? currentIndex.current + 1
        : event.nativeEvent.contentOffset.x < WIDTH
          ? currentIndex.current + 1
          : currentIndex.current

      if (newIndex !== currentIndex.current && screens[newIndex]) {
        currentIndex.current = event.nativeEvent.contentOffset.x / WIDTH
        playing.setValue(currentIndex.current)
        setActiveIndex(currentIndex.current)
        start()
      }
    }
  }, [screens.length])

  const hideIndicators = () => {
    indicatorsRef.current?.setNativeProps({ display: 'none' })
  }
  const showIndicators = () => {
    indicatorsRef.current?.setNativeProps({ display: 'flex' })
  }

  useImperativeHandle(ref, () => ({ showIndicators, hideIndicators }))

  useEffect(() => {
    restartPlaying()
  }, [])

  useEffect(() => {
    if (activeIndex) {
      scrollView.current?.scrollTo({ x: WIDTH, animated: false })
    } else {
      scrollView.current?.scrollTo({ x: 0, animated: false })
    }
    onActiveIndexChanged?.(activeIndex, screens[activeIndex])
  }, [activeIndex])

  const screensToRender = [screens[activeIndex - 1], screens[activeIndex], screens[activeIndex + 1]]

  return (
    <SwipeModal isVisible={true} showHeader={false} enableSwipe={false} >
      <Animated.ScrollView
        ref={scrollView}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        snapToInterval={WIDTH}
        disableIntervalMomentum={true}
        keyboardDismissMode="on-drag"
        onScroll={onScrollEvent}
        scrollEventThrottle={100}
        decelerationRate={'fast'}
        bounces={false}
      >
        {
          screensToRender.map((screen, index) => {
            if (screen) {
              const { Component, props = {} } = screen
              return (
                <CustomPressable
                  style={styles.ScreenContainer}
                  key={`screens-${index}`}
                  onPressIn={pause}
                  onPressOut={start}
                  onLongPress={() => null}
                  onPress={onPress}
                  debounceDelay={100}
                  disabled={screens.length < 2}
                >
                  <Component {...props}/>
                </CustomPressable>
              )
            }
            return null
          })
        }
      </Animated.ScrollView>

      <View ref={indicatorsRef} style={styles.IndicatorContainer}>
        {screens.map((_, index) => (
          <Indicator key={`indicator-${index}`} index={index} playing={playing} width={indicatorWidth} />
        ))}
      </View>
    </SwipeModal>
  )
})
