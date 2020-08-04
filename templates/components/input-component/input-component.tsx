import * as React from 'react'
import { forwardRef, useImperativeHandle, useState } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View } from 'react-native'
import { Input } from 'react-native-elements'

import { InputComponentProps } from './input-component.props'
import { inputComponentStyles as styles } from './input-component.styles'
import PasswordVisibleIcon from './assets/password-visible-icon.svg'
import PasswordInvisibleIcon from './assets/password-invisible-icon.svg'
import { colors } from '../../../app/theme'

export const InputComponent: React.FunctionComponent<InputComponentProps> = forwardRef((props: InputComponentProps, ref) => {
  let [isFieldActive, setIsFieldActive] = useState(false)
  const titlePosition = new Animated.Value(isFieldActive ? 1 : 0)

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

  const renderRightIcon = () => {
    if (props.iconVisible) {
      return (
        <TouchableOpacity
          hitSlop={styles.HitSlop}
          style={styles.EyeIcon}
          onPress={() => setSecureEntry(!secureEntry)}
        >
          {secureEntry ? <PasswordInvisibleIcon width={18}/> : <PasswordVisibleIcon width={18}/>}
        </TouchableOpacity>
      )
    }
    return null
  }

  const renderLeftIcon = () => {
    if (props.placeholder === 'Mobile No.' && isFieldActive) {
      return (<Text style={styles.PhoneCode}>+91</Text>)
    } else if (props.placeholder === 'Amount' && isFieldActive) {
      return (<Text style={styles.PhoneCode}>{'\u20B9'}</Text>)
    }
    return null
  }

  return (
    <View>
      <View
        style={[
          styles.Wrapper,
          props.customContainerStyle,
          {
            borderBottomColor: isFieldColorActive ? colors.palette.blue_4A : colors.palette.grey_BF,
          },
        ]}
      >
        <View style={[styles.AnimatedView, props.customAnimatedViewStyle]}>
          <Animated.View
            style={[
              styles.PlaceholderContainer,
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
                styles.InActiveTitleStyle,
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
              style={[isFieldColorActive ? styles.ActiveTitleStyle : styles.InActiveTitleStyle,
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
          <View style={styles.rowContainer}>
            <Input
              containerStyle={[styles.TextInput, props.customTextInputStyle]}
              inputContainerStyle={styles.TextInputContainer}
              inputStyle={styles.inputStyle}
              maxLength={props.maxLength}
              ref={props.reference}
              underlineColorAndroid={colors.palette.transparent}
              onFocus={handleFocus}
              onBlur={handleBlur}
              value={props.value.replace(/\s/g, '')}
              secureTextEntry={secureEntry}
              returnKeyType={props.returnKeyType}
              errorMessage={props.isError ? props.errorText : props.descriptiveText}
              errorStyle={props.isError ? styles.ErrorText : styles.DescriptiveText}
              onChangeText={props.onChangeText}
              keyboardType={props.keyboardType}
              onSubmitEditing={props.onSubmitEditing}
              rightIcon={renderRightIcon()}
              leftIcon={renderLeftIcon()}
            />
          </View>
        </View>
      </View>
    </View>
  )
})
