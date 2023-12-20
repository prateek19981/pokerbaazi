import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated as RNAnimated, View } from 'react-native'

import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { CustomImage, CustomPressable } from '../custom-native-components'

import { INDICATOR_MARGIN, INDICATOR_SPACING, styles, WIDTH } from './shorts.styles'
import { Gesture, GestureDetector, images, PACK_VERSION, TRACK_EVENTS, trackEventCleverTapWithJustExtraParams } from '@utils'
import { useStores } from '@models'
import Animated, { FadeIn, Easing, runOnJS } from 'react-native-reanimated'

interface IndicatorProps {
  playing: RNAnimated.Value
  index: number
  width: number
}

const IntroFramesDurationMap = {
  PokerShuffledIntroSingleBiggestWin: 4000,
  PokerShuffledTopStates: 4000,
  PokerShuffledIntroFriend: 4000,
  PokerShuffledIntroTourney: 4000,
  PokerShuffledPublicWelcome: 3000,
  PokerShuffledPrivateWelcome: 3000,

  PokerShuffledWithdrawls: 7000,
  PokerShuffledMostUsedEmoji: 7000,
  PokerShuffledMostUsedThrowable: 7000,
  PokerShuffledTourneyPlayed: 7000,
  PokerShuffledTourneyCashed: 7000,
  PokerShuffledTourneyBigWin: 7000,
  PokerShuffledTourneyTopSpot: 7000,

  PokerShuffledBestFriend: 7000,
  PokerShuffledFavouriteOpponent: 7000,
  PokerShuffledRival: 7000,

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
      <RNAnimated.View style={[styles.Indicator, animatedStyle]} />
    </View>
  )
}

interface ShortsProps {
  screens: any[]
  duration?: number
  onActiveIndexChanged: (index:number, screen:any) => void
}

export const Shorts = forwardRef((props:ShortsProps, ref) => {
  const { screens = [], onActiveIndexChanged } = props
  const store = useStores()

  const [activeIndex, setActiveIndex] = useState(0)
  const { Component: FrameComponent, props: frameProps, key: frameKey } = screens[activeIndex] || {}

  const indicatorWidth = (WIDTH - INDICATOR_MARGIN - INDICATOR_SPACING) / screens.length

  const playing = useRef(new RNAnimated.Value(0)).current
  const scrollView = useRef(null)
  const startTime = useRef(0)
  const pauseTime = useRef(0)
  const currentIndex = useRef(0)
  const timingAnimationRef = useRef<RNAnimated.CompositeAnimation>(null)
  const indicatorsRef = useRef<View>(null)
  const currentPlayingScreen = useRef(null)

  const start = useCallback(() => {
    if (currentIndex.current < screens.length) {
      const animationDuration = IntroFramesDurationMap[screens[currentIndex?.current]?.key] || 10000
      timingAnimationRef.current = RNAnimated.timing(playing, {
        toValue: currentIndex.current + 1,
        duration: pauseTime.current ? animationDuration - (pauseTime.current - startTime.current) : animationDuration,
        useNativeDriver: true,
        easing: Easing.linear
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
    if (currentPlayingScreen.current !== screens[currentIndex.current]?.key) {
      currentPlayingScreen.current = screens[currentIndex.current]?.key
      trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.SHUFFLED_SCREEN_VIEWED, store.AuthStore, {
        userId: store.AuthStore.userId,
        username: store.AuthStore.userNickname,
        packVersion: PACK_VERSION,
        screen_name: currentPlayingScreen.current
      }, true)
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

  const onPress = useCallback((pressSide: 'left'|'right') => {

    if (pressSide === 'left') {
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

  useImperativeHandle(ref, () => ({ showIndicators, hideIndicators, start, pause }))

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

  const pressLeft = useRef(() => onPress('left')).current
  const pressRight = useRef(() => onPress('right')).current
  return (
    <SwipeModal isVisible={true} showHeader={false} enableSwipe={false} >
      <RNAnimated.ScrollView
        ref={scrollView}
        showsHorizontalScrollIndicator={false}
        snapToInterval={WIDTH}
        disableIntervalMomentum={true}
        keyboardDismissMode="on-drag"
        onScroll={onScrollEvent}
        scrollEventThrottle={16.67}
        decelerationRate={'fast'}
        bounces={false}
        style={styles.ScrollViewBackground}
        scrollEnabled={false}
      >
        <AnimatedFrame Component={FrameComponent} props={frameProps} screenKey = {frameKey}/>
      </RNAnimated.ScrollView>

      {/* forward and backward tap */}
      <View style={styles.TapContainer}>
        <View style={styles.LogoContainer}>
          <CustomImage resizeMode={'contain'} style={styles.Logo} source={images.pokerbaazi_text_logo} />
        </View>
        <TapAndHoldButton onPressIn={pause} onPressOut={start} onPress={pressLeft} disabled={screens.length < 2} />
        <TapAndHoldButton onPressIn={pause} onPressOut={start} onPress={pressRight} disabled={screens.length < 2} />
      </View>

      {/* indicators */}
      <View ref={indicatorsRef} style={styles.IndicatorContainer}>
        {screens.map((_, index) => (
          <Indicator key={`indicator-${index}`} index={index} playing={playing} width={indicatorWidth} />
        ))}
      </View>
    </SwipeModal>
  )
})

const AnimatedFrame = ({ Component, props = {}, screenKey }) => {
  if (Component) {
    return (
      <Animated.View
        style={styles.ScreenContainer}
        key={`screens-${screenKey}`}
        entering={ FadeIn.duration(600).easing(Easing.ease)}
      >
        <Component {...props}/>
      </Animated.View>
    )
  }
  return null
}

const TapAndHoldButton = (props:TapAndHoldButtonProps) => {
  const { onPressIn, onPressOut, onPress, disabled } = props
  if (disabled) { return <></> }
  const panGesture = Gesture.Pan()
    .onBegin(() => { runOnJS(onPressIn)() })
    .onFinalize(() => { runOnJS(onPressOut)() })
  const tapGesture = Gesture.Tap()
    .onEnd((_event, success) => { if (success) { runOnJS(onPress)() } })
  const gesture = Gesture.Exclusive(panGesture, tapGesture)
  return (
    <View style={styles.TapButtons}>
      <GestureDetector gesture={gesture}>
        <View style={styles.TapButtons} />
      </GestureDetector>
    </View>
  )
}
interface TapAndHoldButtonProps {
  onPressIn: () => void
  onPressOut: ()=>void
  onPress: ()=>void
  disabled: boolean
}
