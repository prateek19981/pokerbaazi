import React, { ForwardedRef, forwardRef, useRef } from 'react'
import { Animated, GestureResponderEvent, Pressable, PressableProps, ViewStyle } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { commonStyles, useTheme } from '@theme'
import { makeStyles } from './custom-pressable.styles'
import { config } from '@config'

export enum ButtonType {
  DEFAULT = 'default',
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large'
}

export enum AnimationType {
  PRESS = 'press',
  OPACITY = 'opacity',
}

export interface CustomPressableProps extends PressableProps {
  debounceDelay?: number
  style?:any
  animated?: boolean
  animationType?: AnimationType
  activeOpacity?: number
  pressInDuration?: number
  pressOutDuration?: number
  pressInScale?: number
  pressOutScale?: number
  cardView?: boolean
  entering?: any
  exiting?: any
  layout?: any
  buttonType?: ButtonType
  useRn?: boolean
}

const ReanimatedPressable = Reanimated.createAnimatedComponent(Pressable)
const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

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
    animationType = AnimationType.PRESS,
    activeOpacity = config.BUTTON_ACTIVE_OPACITY,
    ...rest
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const TimingInConfig = { duration: pressInDuration }
  const TimingOutConfig = { duration: pressOutDuration }

  const animatedButtonScale = useSharedValue(1)

  const onCustomPressIn = useRef(() => {
    animatedButtonScale.value =
      animationType === AnimationType.OPACITY
        ? activeOpacity
        : withTiming(pressInScale, TimingInConfig)
  }).current
  const onCustomPressOut = useRef(() => {
    animatedButtonScale.value =
      animationType === AnimationType.OPACITY
        ? 1
        : animatedButtonScale.value = withTiming(pressOutScale, TimingOutConfig)
  }).current

  const animatedScaleStyle = useAnimatedStyle(() => {
    if (animationType === AnimationType.OPACITY) {
      return { opacity: animatedButtonScale.value }
    } else {
      return { transform: [{ scale: animatedButtonScale.value }] }
    }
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

const RNAnimatedCustomPressable = forwardRef((props:CustomPressableProps, ref:ForwardedRef<any>) => {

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
    animationType = AnimationType.PRESS,
    activeOpacity = config.BUTTON_ACTIVE_OPACITY,
    ...rest
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const TimingInConfig = { duration: pressInDuration }
  const TimingOutConfig = { duration: pressOutDuration }

  const animatedButtonScale = useRef(new Animated.Value(1)).current

  const onCustomPressIn = useRef(() => {
    if (animationType === AnimationType.OPACITY) {
      animatedButtonScale.setValue(activeOpacity)
    } else {
      Animated.timing(animatedButtonScale, {
        duration: TimingInConfig.duration,
        toValue: pressInScale,
        useNativeDriver: true,
      }).start()
    }
  }).current
  const onCustomPressOut = useRef(() => {
    if (animationType === AnimationType.OPACITY) {
      animatedButtonScale.setValue(1)
    } else {
      Animated.timing(animatedButtonScale, {
        duration: TimingOutConfig.duration,
        toValue: pressOutScale,
        useNativeDriver: true,
      }).start()
    }
  }).current

  const animatedScaleStyle = useRef(
    animationType === AnimationType.OPACITY
      ? { opacity: animatedButtonScale }
      : { transform: [{ scale: animatedButtonScale }] }
  ).current

  return (
    <AnimatedPressable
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
    animated = true,
    useRn = false,
    pressInDuration = 200,
    pressOutDuration = 200,
    pressInScale = 0.92,
    pressOutScale = 1,
    cardView = false,
    style,
    buttonType = ButtonType.DEFAULT,
    animationType = AnimationType.PRESS,
    activeOpacity = config.BUTTON_ACTIVE_OPACITY,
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

  let customStyle = {
    width: null,
    height: null,
    borderRadius: null
  } as ViewStyle
  if ([ButtonType.LARGE, ButtonType.MEDIUM].includes(buttonType)) {
    customStyle = commonStyles.BigButton
  }
  if (buttonType === ButtonType.MEDIUM) {
    customStyle.width = '100%'
  }

  if (useRn) {
    return (
      <RNAnimatedCustomPressable
        pressInScale={pressInScale}
        pressOutScale={pressOutScale}
        pressInDuration={pressInDuration}
        pressOutDuration={pressOutDuration}
        cardView={cardView}
        style={[style, customStyle]}
        ref={ref}
        onPress={onPress && onPressDebounce}
        buttonType={buttonType}
        animationType={animationType}
        {...rest}
      />
    )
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
        animationType={animationType}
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
