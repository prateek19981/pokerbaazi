import { useTheme } from '@theme'
import { makeStyles } from './otp-view.styles'
import React, { FunctionComponent, useEffect, useState } from 'react'
import { InteractionManager, Keyboard, TextStyle, View, ViewStyle } from 'react-native'
import { CustomText, CustomTextInput, CustomPressable, CustomView } from '@components'

export interface OtpViewProps {
  otp: string
  onSubmit: FunctionType
  onChange: FunctionType
  shouldAutoFocus?: boolean
  containerStyle?: ViewStyle
  otpViewStyle?: ViewStyle
  OutputTextStyle?: TextStyle
}
export const OtpView: FunctionComponent<OtpViewProps> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { shouldAutoFocus = true, containerStyle = {}, otpViewStyle = {}, OutputTextStyle = {} } = props
  const autoFocus = React.useRef(null)

  const [value, setValue] = useState('')
  const [keyboardStatus, setKeyboardStatus] = useState('')

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => setKeyboardStatus('display'))
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => setKeyboardStatus('none'))
    return (): void => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])
  const changeText = (val): void => {
    if (/^\d*$/.test(val)) {
      setValue(val)
      props.onChange && props.onChange(val)
      if (val.length === 6) {
        props.onSubmit && props.onSubmit(val)
      }
    }
  }

  const handleFocusInput = (): void => {
    shouldAutoFocus && autoFocus.current?.blur()
    shouldAutoFocus && autoFocus.current?.focus()
  }

  useEffect(() => (): void => props.onChange(''), [])

  useEffect(() => {
    props.otp && changeText(props.otp)
  }, [props.otp])

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      handleFocusInput()
    })
  }, [shouldAutoFocus])

  const handleTouchStart = (): void => {
    if (keyboardStatus === 'none') {
      handleFocusInput()
    }
  }

  const onLayout = (): void => {
    shouldAutoFocus && handleFocusInput()
  }

  return (
    <View style={styles.NumberView}>
      <CustomView style={styles.HiddenTextInputContainer} pointerEvents={'none'}>
        <CustomTextInput
          onLayout={onLayout}
          selection={{ start: value.length, end: value.length }}
          style={styles.TextInput}
          maxLength={6}
          keyboardType="number-pad"
          onChangeText={changeText}
          textContentType="oneTimeCode"
          caretHidden={true}
          value={value}
          keyboardAppearance="dark"
          ref={autoFocus}
          contextMenuHidden={true}
          selectionColor={colors.palette.white}
          selectTextOnFocus={false}
          underlineColorAndroid="transparent"
        />
      </CustomView>
      <CustomView style={styles.ContainerView}>
        <CustomPressable animated={false} onPress={handleTouchStart} style={[styles.TextOutput, containerStyle]}>
          {[1, 2, 3, 4, 5, 6].map((elem, index) => (
            <CustomView key={index} style={[styles.OutputView, otpViewStyle]}>
              <CustomText style={[styles.OutputText, OutputTextStyle]}>{value[index]}</CustomText>
            </CustomView>
          ))}
        </CustomPressable>
      </CustomView>
    </View>
  )
}
