import React, { memo, useMemo, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { string } from 'react-native-redash'
import Animated from 'react-native-reanimated'
import { PanGestureHandler, State } from 'react-native-gesture-handler'

import { isEventEnd, isMoveEnd } from '@utils'

import { CarouselProps } from './carousel.props'
import { timing } from './timing'

const {
  set,
  cond,
  eq,
  and,
  greaterOrEq,
  lessOrEq,
  block,
  sub,
  add,
  Value,
  event,
  or,
  onChange,
  neq,
  proc,
  sqrt,
  multiply,
  divide,
  call,
  interpolate,
  Extrapolate,
  round,
} = Animated

const module = proc((value: Animated.Adaptable<number>) => sqrt(multiply(value, value)))

const getNextIndex = proc((translationX, index) =>
  cond(
    lessOrEq(new Value(0), translationX),
    sub(index, 1),
    add(index, 1),
  ),
)

const update = proc((nextTab, x, index) =>
  block([set(x, 0), set(index, nextTab)]),
)

const checkCanChangeIndex = proc((transX, state, velocityX, width) =>
  and(
    isMoveEnd(state),
    or(
      lessOrEq(transX, multiply(width, -0.3)),
      greaterOrEq(transX, multiply(width, 0.3)),
      and(
        greaterOrEq(module(velocityX), 300),
        greaterOrEq(transX, multiply(width, 0.05)),
      ),
      and(
        greaterOrEq(module(velocityX), 300),
        lessOrEq(transX, multiply(width, -0.05)),
      ),
    ),
  ),
)

const checkCanMove = proc((transX, index, lastIndex) => {
  return and(
    greaterOrEq(index, 0),
    lessOrEq(index, lastIndex),
    cond(eq(index, 0), lessOrEq(transX, 0), 1),
    cond(eq(index, lastIndex), greaterOrEq(transX, 0), 1),
  )
})

const ifLoop = proc((isLoop, index, dataLength) => {
  return cond(
    isLoop,
    block([
      cond(eq(index, 1), set(index, sub(dataLength, 3))),
      cond(eq(index, sub(dataLength, 2)), set(index, 2))
    ])
  )
})

// @ts-ignore
const getPointersEvent = proc(({ animatedIndex, itemIndex }) => {
  return cond(
    eq(round(animatedIndex), itemIndex),
    string`auto`,
    string`none`
  )
})

const createNativeEvent = proc(
  (
    prevX,
    currentState,
    index,
    lastIndex,
    currentX,
    itemWidth,
    translationX,
    state,
    velocityX,
  ) =>
    block([
      cond(
        checkCanMove(translationX, index, lastIndex),
        set(prevX, translationX),
        set(prevX, divide(translationX, 3))
      ),
      block([
        cond(
          neq(isMoveEnd(state), 1),
          cond(
            checkCanMove(translationX, index, lastIndex),
            set(currentX, translationX),
            set(currentX, divide(translationX, 3))
          )
        ),
        onChange(state, [
          set(currentState, state),
          cond(
            and(
              checkCanMove(translationX, index, lastIndex),
              checkCanChangeIndex(
                translationX,
                state,
                velocityX,
                itemWidth,
              ),
            ),
            update(getNextIndex(translationX, index), currentX, index),
            update(index, currentX, index),
          ),
        ]),
      ]),
    ]),
)

const Handle = {
  OFF: 0,
  ON: 1,
}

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
  } = props

  const _data = useMemo(() => {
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

  const info = useRef({
    autoplay
  }).current
  info.autoplay = autoplay

  const self = useRef((() => {
    const dataLength = new Value(_data.length)
    const isHandle = new Value<number>(Handle.OFF)
    let index = loop ? initialIndex + 2 : initialIndex

    const current = {
      x: new Value(0),
      index: new Value(index),
      sum: null,
      state: new Value(State.UNDETERMINED),
    }
    current.sum = add(multiply(current.index, -itemWidth), current.x)

    const prev = {
      x: new Value(0),
      index: new Value(index),
      sum: null
    }
    prev.sum = add(multiply(prev.index, -itemWidth), prev.x)

    // timer
    let timer = null

    const stopAutoplay = () => {
      clearTimeout(timer)
    }

    const startAutoplay = () => {
      if (info.autoplay) {
        timer = setTimeout(() => {
          if (index < _data.length - 1) {
            isHandle.setValue(1)
            current.index.setValue(index + 1)
          }
        }, interval)
      }
    }

    const translateX = block([
      cond(
        or(isEventEnd(current.state), isHandle),
        timing({
          duration: 150,
          from: prev.sum,
          to: current.sum,
          onFinished: [
            // run after animation is finished
            ifLoop(loop ? 1 : 0, current.index, dataLength),
            set(prev.index, current.index),
            set(isHandle, Handle.OFF),
            call([current.index], ([newIndex]) => {
              index = newIndex
              stopAutoplay()
              startAutoplay()
            })
          ]
        }),
        current.sum,
      )
    ])

    const onGestureEvent = event([{
      nativeEvent: ({ translationX, state, velocityX }) => createNativeEvent(
        prev.x,
        current.state,
        current.index,
        sub(dataLength, 1),
        current.x,
        itemWidth,
        translationX,
        state,
        velocityX,
      ),
    }])

    const animatedIndex = interpolate(translateX, {
      inputRange: [-itemWidth, 0],
      outputRange: [1, 0],
    })

    return {
      onGestureEvent,
      dataLength,
      translateX,
      animatedIndex,
      stopAutoplay,
      startAutoplay,
      index,
      currentIndex: current.index
    }
  })()).current

  useEffect(() => {
    if (autoplay) {
      self.startAutoplay()
    } else {
      self.stopAutoplay()
    }

    return () => {
      self.stopAutoplay()
    }
  }, [autoplay, self])

  // @ts-ignore
  return useMemo(() => (
    <View style={[{ width, overflow: 'hidden' }, style]}>
      <PanGestureHandler
        activeOffsetX={[-10, 10]}
        activeOffsetY={[-1000000, 1000000]} // Number.POSITIVE_INFINITY
        onGestureEvent={self.onGestureEvent}
        onHandlerStateChange={self.onGestureEvent}
        maxPointers={1}
      >
        <Animated.View style={[
          {
            width: _data.length * itemWidth,
            flexDirection: 'row',
          },
          contentContainerStyle,
          {
            transform: [
              { translateX: self.translateX },
            ],
          }]}>
          {_data.map((item, index) => (
            <Animated.View
              pointerEvents={getPointersEvent({ animatedIndex: self.animatedIndex, itemIndex: new Value(index) }) as any}
              key={index}
              style={{ width: itemWidth }}>
              {renderItem({
                item,
                animatedIndex: self.animatedIndex as any,
                itemWidth,
                index,
              })}
            </Animated.View>
          ))}
        </Animated.View>
      </PanGestureHandler>
      {!!renderPagination && renderPagination({
        data: _data,
        animatedIndex: (!loop ? self.animatedIndex : interpolate(self.animatedIndex, {
          inputRange: [2, _data.length - 2],
          outputRange: [0, data.length],
          extrapolate: Extrapolate.CLAMP,
        })) as any,
        itemWidth,
      })}
    </View>
  ), [width, style, self.onGestureEvent, self.translateX, self.animatedIndex, _data, itemWidth, contentContainerStyle, renderPagination, loop, data.length, renderItem])
})
