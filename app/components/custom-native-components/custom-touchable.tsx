import React, { ForwardedRef, forwardRef, useRef } from 'react'
import { Animated, ViewStyle } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { commonStyles, useTheme } from '@theme'
import { makeStyles } from './custom-pressable.styles'
import { config } from '@config'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { AnimationType, ButtonType } from './custom-pressable'

export interface CustomTouchableProps {
  debounceDelay?: number
  style?: ViewStyle | (ViewStyle | undefined | false)[]
  containerStyle?: ViewStyle | ViewStyle[]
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
  onPress?: any
  onPressIn?: any
  onPressOut?: any
  onLongPress?: any
  children?: any
  testID?: any
  hitSlop?: any
  onLayout?: any
}

const ReanimatedTouchable = Reanimated.createAnimatedComponent(TouchableOpacity)
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)

const ReanimatedCustomTouchable = forwardRef((props:CustomTouchableProps, ref:ForwardedRef<any>) => {

  const {
    style,
    containerStyle,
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

  const animatedButtonScale = useSharedValue(1, true)

  const onCustomPressIn = useRef(() => {
    animatedButtonScale.value = withTiming(pressInScale, TimingInConfig)
  }).current

  const onCustomPressOut = useRef(() => {
    animatedButtonScale.value = withTiming(pressOutScale, TimingOutConfig)
  }).current

  const animatedScaleStyle = useAnimatedStyle(() => {
    return { transform: [{ scale: animatedButtonScale.value }] }
  })

  return (
    <ReanimatedTouchable
      ref={ref as any}
      containerStyle={containerStyle}
      style={[animatedScaleStyle, styles.Container, cardView && styles.ContainerWithShadow, style]}
      onPressIn={onCustomPressIn}
      onPressOut={onCustomPressOut}
      onPress={onPress}
      activeOpacity={1}
      {...rest}
    />
  )
})

const RNAnimatedCustomTouchable = forwardRef((props:CustomTouchableProps, ref:ForwardedRef<any>) => {

  const {
    style,
    containerStyle,
    onPress,
    pressInDuration = 100,
    pressOutDuration = 100,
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
    Animated.timing(animatedButtonScale, {
      duration: TimingInConfig.duration,
      toValue: pressInScale,
      useNativeDriver: true,
    }).start()
  }).current

  const onCustomPressOut = useRef(() => {
    Animated.timing(animatedButtonScale, {
      duration: TimingOutConfig.duration,
      toValue: pressOutScale,
      useNativeDriver: true,
    }).start()
  }).current

  const animatedScaleStyle = useRef(
    { transform: [{ scale: animatedButtonScale }] }
  ).current

  return (
    <Animated.View style={animatedScaleStyle}>
      <TouchableOpacity
        ref={ref as any}
        style={[styles.Container, cardView && styles.ContainerWithShadow, style]}
        containerStyle={containerStyle}
        onPressIn={onCustomPressIn}
        onPressOut={onCustomPressOut}
        onPress={onPress}
        activeOpacity={1}
        {...rest}
      />
    </Animated.View>
  )
})

export const CustomTouchable = forwardRef((props:CustomTouchableProps, ref:ForwardedRef<any>) => {

  const {
    onPress,
    onPressIn,
    onPressOut,
    debounceDelay = 500,
    animated = true,
    useRn = false,
    pressInDuration = 200,
    pressOutDuration = 200,
    pressInScale = 0.92,
    pressOutScale = 1,
    cardView = false,
    style,
    containerStyle,
    buttonType = ButtonType.DEFAULT,
    animationType = AnimationType.PRESS,
    activeOpacity = config.BUTTON_ACTIVE_OPACITY,
    ...rest
  } = props

  const isGenericComponent = (animationType === AnimationType.OPACITY) || onPressIn || onPressOut

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const previousPressedTimestamp = useRef(0)

  const onPressDebounce = () => {
    const buttonPressedTimestamp = Date.now()
    if (buttonPressedTimestamp > previousPressedTimestamp.current + debounceDelay) {
      onPress()
    }
    previousPressedTimestamp.current = buttonPressedTimestamp
  }

  let customStyle = { }
  if (buttonType === ButtonType.LARGE) {
    customStyle = commonStyles.BigButton
  }

  if (useRn) {
    if (isGenericComponent) {
      return (
        <AnimatedTouchable
          style={[styles.Container, cardView && styles.ContainerWithShadow, style, customStyle]}
          containerStyle={containerStyle}
          ref={ref}
          onPress={onPress && onPressDebounce}
          activeOpacity={activeOpacity}
          {...rest}
        />
      )
    } else {
      return (
        <RNAnimatedCustomTouchable
          pressInScale={pressInScale}
          pressOutScale={pressOutScale}
          pressInDuration={pressInDuration}
          pressOutDuration={pressOutDuration}
          cardView={cardView}
          style={[style, customStyle]}
          containerStyle={containerStyle}
          ref={ref}
          onPress={onPress && onPressDebounce}
          buttonType={buttonType}
          animationType={animationType}
          {...rest}
        />
      )
    }
  }

  if (animated) {
    if (isGenericComponent) {
      return (
        <ReanimatedTouchable
          style={[styles.Container, cardView && styles.ContainerWithShadow, style, customStyle]}
          containerStyle={containerStyle}
          ref={ref}
          onPress={onPress && onPressDebounce}
          activeOpacity={activeOpacity}
          {...rest}
        />
      )
    } else {
      return (
        <ReanimatedCustomTouchable
          pressInScale={pressInScale}
          pressOutScale={pressOutScale}
          pressInDuration={pressInDuration}
          pressOutDuration={pressOutDuration}
          cardView={cardView}
          style={[style, customStyle]}
          containerStyle={containerStyle}
          ref={ref}
          onPress={onPress && onPressDebounce}
          buttonType={buttonType}
          animationType={animationType}
          {...rest}
        />
      )
    }
  } else {
    return (
      <TouchableOpacity
        containerStyle={containerStyle}
        style={[styles.Container, cardView && styles.ContainerWithShadow, style, customStyle]}
        ref={ref}
        onPress={onPress && onPressDebounce}
        activeOpacity={activeOpacity}
        {...rest}
      />
    )
  }
})
