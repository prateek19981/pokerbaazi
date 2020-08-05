import * as React from 'react'
import { useState } from 'react'
import { Animated, Easing, Text, TextInput, TouchableOpacity, View } from 'react-native'

import { useObserver } from 'mobx-react-lite'

import { amountInputStyles as styles } from './amount-input.styles'
import PasswordVisibleIcon from './assets/password-visible-icon.svg'
import PasswordInvisibleIcon from './assets/password-invisible-icon.svg'
import { colors } from '../../../app/theme'

import { AmountInputProps } from './amount-input.props'

export const AmountInput: React.FunctionComponent<AmountInputProps> = props => {
  const {
    returnKeyType = 'done',
    keyboardType = 'default',
    secureTextEntry = true,
    placeholder = 'placeholder',
    maxLength = 10,
    iconVisible = true,
    descriptiveText = 'descriptiveText',
    isError = false,
    errorText = 'error text',
    errorTextStyle = {},
    customContainerStyle = {},
    descriptiveTextStyle = {},
    customTextInputStyle = {},
    customAnimatedViewStyle = {},
  } = props
  let [isFieldActive, setIsFieldActive] = useState(false)
  const titlePosition = new Animated.Value(isFieldActive ? 1 : 0)
  let [isFieldColorActive, setIsFieldColorActive] = useState(false)
  const [secureEntry, setSecureEntry] = useState(secureTextEntry)

  const handleFocus = () => {
    if (!isFieldActive) {
      Animated.parallel([
        Animated.timing(titlePosition, {
          toValue: 1,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsFieldColorActive((isFieldColorActive = true))
        setIsFieldActive((isFieldActive = true))
      })
    } else {
      setIsFieldColorActive((isFieldColorActive = true))
    }
  }

  const handleBlur = () => {
    if (!false) {
      Animated.parallel([
        Animated.timing(titlePosition, {
          toValue: 0,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsFieldActive((isFieldActive = false))
        setIsFieldColorActive((isFieldColorActive = false))
      })
    } else {
      setIsFieldColorActive((isFieldColorActive = false))
    }
  }

  return useObserver(() => (
    <View>
      <View
        style={[
          styles.Wrapper,
          customContainerStyle,
          {
            borderBottomColor: isFieldColorActive ? colors.palette.blue04 : colors.palette.greyBF,
          },
        ]}
      >
        <View style={[styles.AnimatedView, customAnimatedViewStyle]}>
          <Animated.View
            style={[
              styles.PlaceholderContainer,
              {
                transform: [
                  {
                    translateY: titlePosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -20],
                    }),
                  },
                  {
                    scale: titlePosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 0.7],
                    }),
                  },
                  { perspective: 1000 },
                ],
              },
            ]}
          >
            <Animated.Text
              style={[
                styles.TitleStyle,
                styles.GreyText,
                {
                  opacity: titlePosition.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 0],
                  }),
                },
              ]}
            >
              {placeholder}
            </Animated.Text>
            <Animated.Text
              style={[
                styles.TitleStyle,
                styles.BlueText,
                {
                  opacity: titlePosition.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 1],
                  }),
                },
              ]}
            >
              {placeholder}
            </Animated.Text>
          </Animated.View>
          <View style={styles.Row}>
            {isFieldActive ? (
              <View style={styles.MobilePrefix}>
                <Animated.Text
                  style={[
                    styles.StaticText,
                    { color: colors.palette.blue04 },
                    {
                      opacity: titlePosition.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 1],
                      }),
                    },
                  ]}
                >
                  {'\u20B9'}
                </Animated.Text>
              </View>
            ) : null}

            <TextInput
              style={[styles.TextInput, customTextInputStyle]}
              maxLength={maxLength}
              underlineColorAndroid={'transparent'}
              onFocus={handleFocus}
              onBlur={handleBlur}
              value={''}
              secureTextEntry={secureEntry}
              returnKeyType={returnKeyType}
              onChangeText={() => {
              }}
              keyboardType={keyboardType}
              onSubmitEditing={() => {
              }}
            />
          </View>
        </View>

        {iconVisible ? (
          <TouchableOpacity
            hitSlop={styles.PasswordIcon}
            style={styles.EyeIcon}
            onPress={() => setSecureEntry(!secureEntry)}
          >
            {secureEntry ? <PasswordInvisibleIcon/> : <PasswordVisibleIcon/>}
          </TouchableOpacity>
        ) : null}
      </View>

      {isError ? (
        <Text style={[styles.ErrorText, errorTextStyle]}>{errorText}</Text>
      ) : (
        <Text style={[styles.DescriptiveText, descriptiveTextStyle]}>
          {descriptiveText}
        </Text>
      )}
    </View>
  ))
}
