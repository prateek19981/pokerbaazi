import React, { useRef, memo, useEffect } from 'react'
import { View } from 'react-native'
import { CardViewProps } from './card-view.props'
import { styles, shadow } from './card-view.styles'
import { TapGestureHandler, State, TouchableOpacity } from 'react-native-gesture-handler'
import Animated from 'react-native-reanimated'
import { useGestureHandler, useValue, withTimingTransition, useConst } from 'react-native-redash'

import { isEventEnd } from '@utils'

const {
  interpolate,
  multiply,
  cond,
  onChange,
  block,
  call,
  eq,
  and,
} = Animated

const MIN_ELEVATION = 1
const MAX_ELEVATION = 20
const DEFAULT_SPEED = 75

export const RenderCardViewWithAnimation: React.FunctionComponent<CardViewProps> = memo(props => {
  const { children, style, disabled, onPress, speed = DEFAULT_SPEED, shadowRatio = 1 } = props

  const state = useValue(State.FAILED)
  const gestureHandler = useGestureHandler({ state })

  const _onPress = useRef(onPress)
  useEffect(() => {
    _onPress.current = onPress
  }, [onPress])

  const animated = useConst(withTimingTransition(block([
    onChange(
      state,
      cond(
        and(eq(state, State.END), _onPress.current ? 1 : 0),
        call([state], () => !!_onPress.current && _onPress.current()),
      ),
    ),
    isEventEnd(state)
  ]), { duration: speed }))

  const animatedShadow = multiply(animated, shadowRatio)

  const translateY = interpolate(animated, {
    inputRange: [0, 1],
    outputRange: [0, -10],
  })

  return (
    <TapGestureHandler
      {...gestureHandler}
      enabled={!disabled}
      maxDurationMs={30000}
      minPointers={1}
    >
      <Animated.View style={[
        styles.Container,
        style,
        disabled ? styles.Disabled : shadow(animatedShadow),
        {
          transform: [{
            translateY,
          }],
        },
      ]}>
        {children}
      </Animated.View>
    </TapGestureHandler>
  )
})

const renderCardViewWithTouchable = (children, style, disabled, onPress) => {
  return (
    <TouchableOpacity
      style={[
        styles.ContainerWithShadow,
        style,
      ]}
      disabled={disabled || !onPress}
      activeOpacity={0.6}
      onPress={(onPress)}
    >
      {children}
    </TouchableOpacity>)
}

const renderCardView = (children, style) => {
  return (
    <View style={[
      styles.ContainerWithShadow,
      style,
    ]}>
      {children}
    </View>
  )
}

export const CardView: React.FunctionComponent<CardViewProps> = memo(props => {
  const { children, style, disabled, onPress, speed = DEFAULT_SPEED, isShowAnimation, isTouchable } = props

  if (isShowAnimation) {
    return (
      <RenderCardViewWithAnimation
        // children={children}
        style={style}
        disabled={disabled}
        onPress={onPress}
        speed={speed}
        {...props}
      >
        {children}
      </RenderCardViewWithAnimation>)
  }

  if (isTouchable) { return (renderCardViewWithTouchable(children, style, disabled, onPress)) }

  return (renderCardView(children, style))
})
