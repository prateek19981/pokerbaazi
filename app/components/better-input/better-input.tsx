import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, InteractionManager, View } from 'react-native'
import trim from 'lodash/trim'
import isString from 'lodash/isString'

import { Icon, useTheme } from '@theme'

import { CustomAnimatedText, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Input } from '../rn-elements/rn-elements'

import { BetterInputProps } from './better-input.props'
import { makeStyles } from './better-input.styles'

export const BetterInput: React.FunctionComponent<BetterInputProps> = forwardRef((props, ref) => {
  const {
    autoFocus = false,
    secureTextEntry,
    value,
    placeholder,
    isError,
    isUnderline = true,
    errorText,
    descriptiveText,
    style,
    containerStyle,
    placeholderStyle,
    leftIcon,
    rightIcon = null,
    placeholderY = 15,
    setValue = () => null,
    defaultValue,
    isAnimationRequired = true,
    allowSpacedValue = false,
    onFocus,
    focussed,
    onBlur,
    autoCapitalize,
    placeholderInsideTextInput = null,
    errorTextStyle = null,
    ...rest
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isValue = !!trim(value)
  const amountRef = useRef(null)
  const [isFocused, setFocused] = useState(!!autoFocus)
  const [secureEntry, setSecureEntry] = useState(secureTextEntry)
  const animatedValue = useRef(new Animated.Value(isFocused ? 1 : 0)).current

  const color = isFocused
    ? isDark ? colors.palette.whiteEA : colors.palette.blue04
    : isDark ? colors.palette.whiteEA : colors.palette.greyBF
  const placeholderOpacity = (isFocused || isValue) ? 0 : 1

  const animatedConfig = {
    duration: 100,
    easing: Easing.ease,
    useNativeDriver: true,
  }

  const onChangeFocus = (value) => {
    if (!isValue) {
      Animated.timing(animatedValue, {
        toValue: value ? 1 : 0,
        ...animatedConfig,
      }).start(() => {
        // setFocused(value)
      })
    } else {
      setFocused(value)
    }
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      if (autoFocus) {
        setTimeout(() => amountRef.current && amountRef.current.focus(), 600)
      }
    })
    return () => task.cancel()
  }, [autoFocus])

  useEffect(() => {
    if (isValue) {
      Animated.timing(animatedValue, {
        toValue: 1,
        ...animatedConfig,
      }).start()
    }
  }, [animatedConfig, animatedValue, isValue, value])

  useEffect(() => {
    if (defaultValue) {
      setValue(defaultValue)
    }
  }, [animatedValue, defaultValue, setValue])

  useEffect(() => {
    if (focussed) {
      amountRef.current.focus()
    }
  }, [focussed])

  const handleFocus = () => {
    onChangeFocus(true)
    onFocus && onFocus()
  }
  const handleBlur = () => {
    onChangeFocus(false)
    onBlur && onBlur()
  }
  const transformPlaceholderContainer = [
    {
      translateY: animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -placeholderY],
      }),
    },
    {
      scale: animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0.7],
      }),
    },
  ]
  const titleOpacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  })

  const renderRightIcon = () => {
    if (secureTextEntry) {
      return (
        <CustomTouchableOpacity hitSlop={styles.HitSlop} style={styles.EyeIcon} onPress={() => setSecureEntry(!secureEntry)}>
          {secureEntry ? <Icon name={'password-invisible-icon'} size={18} color={colors.palette.grey7b} />
            : <Icon name={'password-visible-icon'} size={18} color={colors.palette.grey7b} />}
        </CustomTouchableOpacity>
      )
    }
    return rightIcon
  }

  const renderLeftIcon = () => {
    return (
      !!leftIcon && (
        <Animated.View style={{ opacity: animatedValue, transform: [{ scale: animatedValue }] }}>
          {isString(leftIcon) ? <CustomText style={styles.PhoneCode}>{leftIcon}</CustomText> : leftIcon}
        </Animated.View>
      )
    )
  }
  let placeholderJSX
  if (isAnimationRequired) {
    placeholderJSX = <>
      <CustomAnimatedText style={[styles.InActiveTitleStyle, { opacity: titleOpacity, color }, placeholderStyle]}>
        {placeholder}
      </CustomAnimatedText>
      <CustomAnimatedText style={[styles.ActiveTitleStyle, { opacity: animatedValue, color }, placeholderStyle]}>
        {placeholder}
      </CustomAnimatedText>
    </>
  } else {
    placeholderJSX = <>
      <CustomAnimatedText style={[styles.ActiveTitleStyle, { opacity: placeholderOpacity, color }, placeholderStyle]}>
        {placeholder}
      </CustomAnimatedText>
    </>
  }

  useImperativeHandle(ref, () => null)

  return (
    <View style={[styles.Container, containerStyle]}>
      <Animated.View style={[styles.PlaceholderContainer, isAnimationRequired && { transform: transformPlaceholderContainer }]}>
        {placeholderJSX}
      </Animated.View>
      <Input
        {...rest}
        ref={amountRef}
        containerStyle={[
          styles.ContentContainer,
          isUnderline && styles.Underline,
          isUnderline && { borderBottomColor: color },
        ]}
        inputStyle={[styles.Input, style]}
        inputContainerStyle={styles.InputContainer}
        underlineColorAndroid={colors.palette.transparent}
        onFocus={handleFocus}
        onBlur={handleBlur}
        value={allowSpacedValue ? value : value.replace(/\s/g, '')}
        secureTextEntry={secureEntry}
        errorMessage={isError ? errorText : descriptiveText}
        errorStyle={isError ? errorTextStyle || styles.ErrorText : styles.DescriptiveText}
        rightIcon={renderRightIcon()}
        leftIcon={renderLeftIcon()}
        placeholder={placeholderInsideTextInput}
        autoCapitalize={autoCapitalize}
      />
    </View>
  )
})
