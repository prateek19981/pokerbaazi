import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'
import { PanGestureHandler, State } from '@utils'
import { CarouselProps } from './carousel.props'
import { styles } from './carousel.styles.ts'

const isMoveEnd = (state: State) => (
  state !== State.ACTIVE && state !== State.BEGAN
)

const {
  Value,
  event,
  multiply,
  add,
} = Animated

export const Carousel = memo((props: CarouselProps) => {
  const {
    itemWidth = 0,
    initialIndex = 0,
    loop = false,
    data = [],
    width = 0,
    style,
    contentContainerStyle,
    renderItem,
    renderPagination,
    interval = 4000,
    autoplay = false,
    inactiveClickable = false,
    disableScroll = false
  } = props

  const carouselData = useMemo(() => {
    let newData = data

    if (loop) {
      newData = [
        data[data.length - 2],
        data[data.length - 1],
        ...data,
        data[0],
        data[1],
      ]
    }

    return newData
  }, [data, loop])

  const self = useRef((() => {
    const refs: (View | null)[] = []
    const index = loop ? initialIndex + 2 : initialIndex

    const x = {
      offset: new Value(0),
      index: new Value(index),
    }

    return ({
      refs,
      isAnimationFinished: true,
      isMoving: false,
      index,
      loopTimer: undefined as any,
      autoPlayTimer: undefined as any,
      x,
      onGestureEvent: event(
        [{ nativeEvent: { translationX: x.offset } }],
        { useNativeDriver: true },
      ),
    })
  })()).current

  const setPointerEvents = (index: number, isEnabled: boolean) => {
    if (!inactiveClickable) {
      self.refs[index] && self.refs[index].setNativeProps({ pointerEvents: isEnabled ? 'auto' : 'none' })
    }
  }

  const setRef = (ref: View | null, index: number) => {
    self.refs[index] = ref
    if (ref && index !== self.index) {
      setPointerEvents(index, false)
    }
  }

  const { animatedIndex, translateX } = useMemo(() => {
    const max = carouselData.length > 0 ? (carouselData.length - 1) * -itemWidth : 0
    const min = 0

    const value = add(
      multiply(self.x.index, -itemWidth),
      self.x.offset,
    )

    const translateX = value.interpolate({
      inputRange: [max - itemWidth, max, min, itemWidth],
      outputRange: [max - itemWidth / 3, max, min, itemWidth / 3],
      extrapolate: 'clamp',
    })

    return {
      translateX,
      animatedIndex: translateX.interpolate({
        inputRange: [-itemWidth, 0],
        outputRange: [1, 0],
      }),
    }
  }, [carouselData.length, itemWidth, self.x.index, self.x.offset])

  const runLoop = useCallback(() => {
    if (loop) {
      const lastIndex = carouselData.length - 1
      const diff = lastIndex - self.index

      if (self.index <= 1 || diff <= 1) {
        let nextIndex = -1

        if (self.index <= 1) {
          nextIndex = diff - 1
        } else if (diff <= 1) {
          nextIndex = diff + 1
        }

        if ((self.index <= 1 || diff <= 1) && nextIndex !== -1) {
          setIndex({ index: nextIndex, animated: false, looped: true })
        }
      }
    }
  }, [loop, carouselData.length, self.index])

  const runAnimation = useCallback(({
    index, duration = 150, looped = true, shouldResetAutoplay = true,
  }) => {
    self.isAnimationFinished = false

    if (shouldResetAutoplay) {
      resetAutoPlay()
    }

    Animated.parallel([
      Animated.timing(self.x.offset, {
        toValue: 0,
        duration,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(self.x.index, {
        toValue: index,
        duration,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      self.isAnimationFinished = true
      if (looped) {
        runLoop()
      }
    })
  }, [runLoop, self])

  const setIndex = useCallback(({ index, animated = true, ...rest }) => {
    setPointerEvents(index, true)
    setPointerEvents(self.index, false)

    self.index = index
    if (animated) {
      runAnimation({ index, ...rest })
    } else {
      self.x.index.setValue(index)
    }
  }, [runAnimation, self])

  const stopAutoPlay = useCallback(() => {
    clearInterval(self.autoPlayTimer)
    self.autoPlayTimer = undefined
  }, [self])

  const runAutoPlay = useCallback(() => {
    if (!self.autoPlayTimer && autoplay) {
      self.autoPlayTimer = setInterval(() => {
        const nextIndex = self.index + 1

        if (self.isAnimationFinished && !self.isMoving) {
          setIndex({ index: nextIndex, duration: 200, shouldResetAutoplay: false })
        }
      }, interval)
    }
  }, [autoplay, interval, self, setIndex])

  const resetAutoPlay = useCallback(() => {
    stopAutoPlay()
    runAutoPlay()
  }, [runAutoPlay, stopAutoPlay])

  useEffect(() => {
    resetAutoPlay()

    return () => {
      clearTimeout(self.loopTimer)
      clearInterval(self.autoPlayTimer)
    }
  })

  const onHandlerStateChange = useCallback((e: ObjectType) => {
    const { nativeEvent: { velocityX = 0, translationX = 0, state = State.UNDETERMINED } } = e

    self.isMoving = true
    if (isMoveEnd(state)) {
      self.isMoving = false

      self.isMoving = false

      const nextIndex = translationX > 0 ? self.index - 1 : self.index + 1

      const canChangeIndex = nextIndex >= 0 && nextIndex <= carouselData.length - 1
      const isXValueEnough = translationX > itemWidth / 2.5 || translationX < -itemWidth / 2.5
      const isFastGesture = Math.abs(velocityX) > 300

      resetAutoPlay()
      if (canChangeIndex && (isXValueEnough || isFastGesture)) {
        setIndex({ index: nextIndex })
      } else {
        runAnimation({ index: self.index })
      }
    }
  }, [self, carouselData.length, itemWidth, resetAutoPlay, setIndex, runAnimation])

  return (
    <View style={[styles.Container, { width}, style]}>
      <PanGestureHandler
        activeOffsetX={[-10, 10]}
        activeOffsetY={[-1000000, 1000000]} // Number.POSITIVE_INFINITY
        onGestureEvent={self.onGestureEvent}
        onHandlerStateChange={onHandlerStateChange}
        maxPointers={disableScroll ? 0 : 1}
      >
        <Animated.View style={[styles.SubContainer, { width: carouselData.length * itemWidth }, contentContainerStyle, { transform: [{ translateX }] }]}>
          {carouselData.map((item, index) => (
            <View
              ref={(ref) => setRef(ref, index)}
              key={index}
              style={{ width: itemWidth }}>
              {renderItem({
                item,
                animatedIndex,
                itemWidth,
                index,
              })}
            </View>
          ))}
        </Animated.View>
      </PanGestureHandler>
      {!!renderPagination && renderPagination({
        data: data,
        animatedIndex: loop
          ? animatedIndex.interpolate({
            inputRange: [2, carouselData.length + 2],
            outputRange: [0, carouselData.length],
            extrapolate: 'clamp',
          })
          : animatedIndex,
        itemWidth,
      })}
    </View>
  )
})
