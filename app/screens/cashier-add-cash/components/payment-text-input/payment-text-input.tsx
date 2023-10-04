import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import trim from 'lodash/trim'

import { useTheme } from '@theme'

import { makeStyles } from './payment-text-input.styles'
import { CustomTouchableOpacity, Icon, Input } from '@components'
import { PaymentTextInputProps } from './payment-text-input.props'

export const PaymentTextInput: React.FunctionComponent<PaymentTextInputProps> = forwardRef((props, ref) => {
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
    placeholderTextColor = null,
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
    if (autoFocus) {
      setTimeout(() => amountRef.current && amountRef.current.focus(), 600)
    }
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
    return leftIcon || false
  }

  useImperativeHandle(ref, () => null)

  return (
    <View style={[styles.Container, containerStyle]}>
      <Input
        {...rest}
        ref={amountRef}
        containerStyle={[
          styles.ContentContainer,
          isUnderline && styles.Underline,
          isUnderline && { borderBottomColor: color },
        ]}
        autoComplete={'off'}
        autoCorrect={false}
        inputStyle={[styles.Input, style]}
        inputContainerStyle={styles.InputContainer}
        underlineColorAndroid={colors.palette.transparent}
        onFocus={handleFocus}
        onBlur={handleBlur}
        value={allowSpacedValue ? value : value?.replace(/\s/g, '')}
        secureTextEntry={secureEntry}
        errorMessage={isError ? errorText : descriptiveText}
        errorStyle={isError ? errorTextStyle || styles.ErrorText : styles.DescriptiveText}
        rightIcon={renderRightIcon()}
        leftIcon={renderLeftIcon()}
        placeholder={placeholder}
        autoCapitalize={autoCapitalize}
        placeholderTextColor={placeholderTextColor}
        // placeholderStyle={placeholderStyle}
      />
    </View>
  )
})
