import React, { forwardRef, useState, useRef, useEffect } from 'react'
import { Animated, Easing, TouchableOpacity, View, Text } from 'react-native'
import { Input } from 'react-native-elements'
import trim from 'lodash/trim'
import isString from 'lodash/isString'

import { colors } from '../../../app/theme'

import PasswordVisibleIcon from './assets/password-visible-icon.svg'
import PasswordInvisibleIcon from './assets/password-invisible-icon.svg'

import { BetterInputProps } from './better-input.props'
import { styles } from './better-input.styles'

export const BetterInput: React.FunctionComponent<BetterInputProps> = forwardRef((props: BetterInputProps, ref) => {
  const {
    autoFocus,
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
    ...rest
  } = props

  const isValue = !!trim(value)

  const [isFocused, setFocused] = useState(!!autoFocus)
  const [secureEntry, setSecureEntry] = useState(secureTextEntry)

  const animatedValue = useRef(new Animated.Value(isFocused ? 1 : 0)).current

  const animatedConfig = {
    duration: 100,
    easing: Easing.ease,
    useNativeDriver: true,
  }

  const onChangeFocus = (value) => {
    if (!isValue) {
      Animated.timing(animatedValue, {
        toValue: value ? 1 : 0,
        ...animatedConfig
      }).start(() => {
        setFocused(value)
      })
    } else {
      setFocused(value)
    }
  }

  useEffect(() => {
    if (isValue) {
      Animated.timing(animatedValue, {
        toValue: 1,
        ...animatedConfig
      }).start()
    }
  }, [isValue])

  const handleFocus = () => {
    onChangeFocus(true)
  }

  const handleBlur = () => {
    onChangeFocus(false)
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

  const color = isFocused ? colors.palette.blue4A : colors.palette.greyBF

  const renderRightIcon = () => {
    if (secureTextEntry) {
      return (
        <TouchableOpacity hitSlop={styles.HitSlop} style={styles.EyeIcon} onPress={() => setSecureEntry(!secureEntry)}>
          {secureEntry ? <PasswordInvisibleIcon width={18} /> : <PasswordVisibleIcon width={18} />}
        </TouchableOpacity>
      )
    }

    return rightIcon
  }

  const renderLeftIcon = () => {
    return !!leftIcon && (
      <Animated.View style={{ opacity: animatedValue }}>
        {isString(leftIcon)
          ? <Text style={styles.PhoneCode}>{leftIcon}</Text>
          : leftIcon }
      </Animated.View>
    )
  }

  return (
    <View
      style={[styles.Wrapper, containerStyle]}
    >
      <Animated.View
        style={[
          styles.PlaceholderContainer,
          { transform: transformPlaceholderContainer },
        ]}
      >
        <Animated.Text
          style={[
            styles.InActiveTitleStyle,
            { opacity: titleOpacity, color },
            placeholderStyle,
          ]}
        >
          {placeholder}
        </Animated.Text>
        <Animated.Text
          style={[
            styles.ActiveTitleStyle,
            { opacity: animatedValue, color },
            placeholderStyle,
          ]}
        >
          {placeholder}
        </Animated.Text>
      </Animated.View>
      <Input
        {...rest}
        autoFocus={autoFocus}
        containerStyle={[
          styles.Container,
          isUnderline && styles.Underline,
          isUnderline && { borderBottomColor: color },
        ]}
        inputStyle={[styles.Input, style]}
        inputContainerStyle={styles.InputContainer}
        ref={ref}
        underlineColorAndroid={colors.palette.transparent}
        onFocus={handleFocus}
        onBlur={handleBlur}
        value={value.replace(/\s/g, '')}
        secureTextEntry={secureEntry}
        errorMessage={isError ? errorText : descriptiveText}
        errorStyle={isError ? styles.ErrorText : styles.DescriptiveText}
        rightIcon={renderRightIcon()}
        leftIcon={renderLeftIcon()}
        placeholder={null}
      />
    </View>
  )
})
