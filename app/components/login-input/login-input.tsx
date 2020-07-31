import * as React from 'react'
import { View, TextInput, Animated, Text, TouchableOpacity, Easing } from 'react-native'
import { LoginInputProps } from './login-input.props'
import { loginInputStyles as styles } from './login-input.styles'
import { useState, forwardRef, useImperativeHandle } from 'react'
import PasswordVisibleIcon from './assets/password-visible-icon.svg'
import PasswordInvisibleIcon from './assets/password-invisible-icon.svg'
import { palette } from '../../theme/palette'

export const LoginInput: React.FunctionComponent<LoginInputProps> = forwardRef((props: LoginInputProps, ref) => {
  let [isFieldActive, setIsFieldActive] = useState(false)
  const titlePosition = new Animated.Value(isFieldActive ? 1 : 0)
  const textColor = new Animated.Value(isFieldActive ? 1 : 0)

  let [isFieldColorActive, setIsFieldColorActive] = useState(false)
  const [secureEntry, setSecureEntry] = useState(props.secureTextEntry)

  const handleFocus = () => {
    if (!isFieldActive) {
      Animated.parallel([
        Animated.timing(titlePosition, {
          toValue: 1,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(textColor, {
          toValue: 1,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: false,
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
    if (!props.value.trim()) {
      Animated.parallel([
        Animated.timing(titlePosition, {
          toValue: 0,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(textColor, {
          toValue: 0,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: false,
        }),
      ]).start(() => {
        setIsFieldActive((isFieldActive = false))
        setIsFieldColorActive((isFieldColorActive = false))
      })
    } else {
      setIsFieldColorActive((isFieldColorActive = false))
    }
  }

  useImperativeHandle(ref, () => {
    return { handleFocus, handleBlur }
  })

  return (
    <View>
      <View
        style={[
          styles.Wrapper,
          props.customContainerStyle,
          {
            borderBottomColor: isFieldColorActive ? palette.blue_4A : palette.grey_BF,
          },
        ]}
      >
        <View style={[styles.AnimatedView, props.customAnimatedViewStyle]}>
          <Animated.View
            style={[
              { position: 'absolute' },
              {
                transform: [
                  {
                    translateY: titlePosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -15],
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
                { color: palette.grey_36, fontSize: 14 },
                {
                  opacity: titlePosition.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 0],
                  }),
                },
              ]}
            >
              {props.placeholder}
            </Animated.Text>
            <Animated.Text
              style={[
                styles.TitleStyle,
                { color: isFieldColorActive ? palette.blue_4A : palette.grey_36, fontSize: 14 },
                {
                  opacity: titlePosition.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 1],
                  }),
                },
              ]}
            >
              {props.placeholder}
            </Animated.Text>
          </Animated.View>
          <View style={{ flexDirection: 'row' }}>
            {props.placeholder === 'Mobile No.' ? (
              <View style={styles.MobilePrefix}>
                <Animated.Text
                  style={[
                    styles.StaticText,
                    {
                      transform: [
                        {
                          translateX: titlePosition.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, 15],
                          }),
                        },
                      ],
                    },
                    {
                      opacity: titlePosition.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 1],
                      }),
                    },
                  ]}
                >
                  +91
                </Animated.Text>
              </View>
            ) : null}

            <TextInput
              style={[
                styles.TextInput,
                props.customTextInputStyle,
                { paddingLeft: props.placeholder === 'Mobile No.' ? 25 : 0 },
              ]}
              maxLength={props.maxLength}
              ref={props.reference}
              underlineColorAndroid={palette.transparent}
              onFocus={handleFocus}
              onBlur={handleBlur}
              value={props.value.replace(/\s/g, '')}
              secureTextEntry={secureEntry}
              returnKeyType={props.returnKeyType}
              onChangeText={props.onChangeText}
              keyboardType={props.keyboardType}
              onSubmitEditing={props.onSubmitEditing}
            />
          </View>
        </View>

        {props.iconVisible ? (
          <TouchableOpacity
            hitSlop={styles.HitSlop}
            style={styles.EyeIcon}
            onPress={() => setSecureEntry(!secureEntry)}
          >
            {secureEntry ? <PasswordInvisibleIcon /> : <PasswordVisibleIcon />}
          </TouchableOpacity>
        ) : null}
      </View>

      {props.isError ? (
        <Text style={[styles.ErrorText, props.errorTextStyle]}>{props.errorText}</Text>
      ) : (
        <Text style={[styles.DescriptiveText, props.descriptiveTextStyle]}>
          {props.descriptiveText}
        </Text>
      )}
    </View>
  )
})
