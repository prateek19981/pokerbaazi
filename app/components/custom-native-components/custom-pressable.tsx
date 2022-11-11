import React, { ForwardedRef, forwardRef, useRef } from 'react'
import { Animated, GestureResponderEvent, Pressable, PressableProps } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { commonStyles, useTheme } from '@theme'
import { makeStyles } from './custom-pressable.styles'

export enum ButtonType {
  DEFAULT = 'default',
  SMALL = 'small',
  LARGE = 'large'
}

export interface CustomPressableProps extends PressableProps {
  debounceDelay?: number
  style?:any
  animated?: boolean
  pressInDuration?: number
  pressOutDuration?: number
  pressInScale?: number
  pressOutScale?: number
  cardView?: boolean
  entering?: any
  exiting?: any
  layout?: any
  buttonType?: ButtonType
}

const ReanimatedPressable = Reanimated.createAnimatedComponent(Pressable)

const ReanimatedCustomPressable = forwardRef((props:CustomPressableProps, ref:ForwardedRef<any>) => {

  const {
    style,
    onPress,
    pressInDuration = 200,
    pressOutDuration = 200,
    pressInScale = 0.92,
    pressOutScale = 1,
    onPressIn,
    onPressOut,
    cardView = false,
    buttonType = ButtonType.DEFAULT,
    ...rest
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const TimingInConfig = { duration: pressInDuration }
  const TimingOutConfig = { duration: pressOutDuration }

  const animatedButtonScale = useSharedValue(1)

  const onCustomPressIn = useRef(() => { animatedButtonScale.value = withTiming(pressInScale, TimingInConfig) }).current
  const onCustomPressOut = useRef(() => { animatedButtonScale.value = withTiming(pressOutScale, TimingOutConfig) }).current

  const animatedScaleStyle = useAnimatedStyle(() => {
    const scale = animatedButtonScale.value
    return { transform: [{ scale }] }
  })

  return (
    <ReanimatedPressable
      ref={ref as any}
      style={[animatedScaleStyle, styles.Container, cardView && styles.ContainerWithShadow, style]}
      onPressIn={onPressIn || onCustomPressIn}
      onPressOut={onPressOut || onCustomPressOut}
      onPress={onPress}
      {...rest}
    />
  )
})

export const CustomPressable = forwardRef((props:CustomPressableProps, ref:ForwardedRef<any>) => {

  const {
    onPress,
    debounceDelay = 500,
    animated = false,
    pressInDuration = 200,
    pressOutDuration = 200,
    pressInScale = 0.92,
    pressOutScale = 1,
    cardView = false,
    style,
    buttonType = ButtonType.DEFAULT,
    ...rest
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const previousPressedTimestamp = useRef(0)

  const onPressDebounce = (event: GestureResponderEvent) => {
    const buttonPressedTimestamp = Date.now()
    if (buttonPressedTimestamp > previousPressedTimestamp.current + debounceDelay) {
      onPress(event)
    }
    previousPressedTimestamp.current = buttonPressedTimestamp
  }

  let customStyle = {}
  if (buttonType === ButtonType.LARGE) {
    customStyle = commonStyles.BigButton
  }

  if (animated) {
    return (
      <ReanimatedCustomPressable
        pressInScale={pressInScale}
        pressOutScale={pressOutScale}
        pressInDuration={pressInDuration}
        pressOutDuration={pressOutDuration}
        cardView={cardView}
        style={[style, customStyle]}
        ref={ref}
        onPress={onPress && onPressDebounce}
        buttonType={buttonType}
        {...rest}
      />
    )
  } else {
    return (
      <Pressable
        style={[styles.Container, cardView && styles.ContainerWithShadow, style, customStyle]}
        ref={ref}
        onPress={onPress && onPressDebounce}
        {...rest}
      />
    )
  }
})

export const AnimatedCustomPressable = Animated.createAnimatedComponent(CustomPressable)
