import React, { FunctionComponent, memo, useEffect, useState } from 'react'
import { InteractionManager, Keyboard, Text, TextInput, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './otp-view.styles'

const Otp: FunctionComponent<OtpViewProps> = observer(props => {

  const { isFocused = false, onOTPFilled, message = '', resetOTP, autoFocussed = true, isForcedDark = false } = props
  const { colors, isDark } = useTheme()
  const styles = isForcedDark ? makeStyles(colors, isForcedDark) : makeStyles(colors, isDark)

  const store = useStores()

  const { otp } = store.OtpStore

  const autoFocus = React.useRef(null)
  const [hasFocus, setHasFocus] = useState(false)
  const setFocus = gotFocus => {
    setHasFocus(gotFocus)
  }
  const [value, setValue] = useState(otp || '')
  const [errorMsg, setErrorMsg] = useState(message)

  const changeText = value => {
    if (/^\d*$/.test(value)) {
      setValue(value)
      onOTPFilled(value)
    }
  }

  useEffect(() => {
    if (!isFocused && !value) {
      Keyboard.dismiss()
    }
  }, [value, isFocused])

  useEffect(() => {
    return () => store.OtpStore.setOTP('')
  }, [])

  useEffect(() => {
    otp && changeText(otp)
  }, [otp])

  useEffect(() => {
    setErrorMsg(message)
  }, [message])

  useEffect(() => {
    setValue('')
    onOTPFilled('')
  }, [resetOTP])

  const isFocus = index => {
    return hasFocus && index === value.length
      ? { borderColor: colors.palette.blue04, borderBottomWidth: 1 }
      : { borderBottomWidth: 1, borderColor: colors.palette.greyBF }
  }

  useEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        if (!autoFocussed) return
        if (isFocused && autoFocus.current) {
          autoFocus.current.focus()
        } else {
          // setValue('')
          // Keyboard.dismiss()
        }
      })

      return () => task.cancel()
    }, [isFocused]),
  )

  const onFocus = () => setFocus(true)

  const onBlur = () => setFocus(false)

  const handleTouchStart = () => {}

  return (
    <View style={styles.NumberView}>
      <View style={styles.HiddenTextInputContainer}>
        <TextInput
          style={styles.TextInput}
          maxLength={6}
          keyboardType="number-pad"
          onChangeText={changeText}
          onFocus={onFocus}
          onBlur={onBlur}
          textContentType="oneTimeCode"
          caretHidden={true}
          value={value}
          keyboardAppearance="dark"
          ref={autoFocus}
          contextMenuHidden={true}
          selectionColor={colors.palette.black0E}
          selectTextOnFocus={false}
          onTouchStart={handleTouchStart}
          underlineColorAndroid={colors.palette.transparent}
          onSubmitEditing={Keyboard.dismiss}
          pointerEvents={autoFocussed ? 'none' : 'auto'}
        />
      </View>
      <View style={styles.ContainerView}>
        <View style={styles.TextOutput}>
          {[1, 2, 3, 4, 5, 6].map((elem, index) => {
            return (
              <View key={index} style={[(autoFocussed ? styles.OutputView : styles.BoxView), isFocus(index)]}>
                <Text style={styles.OutputText}>{value[index]}</Text>
              </View>
            )
          })}
        </View>
      </View>
      {errorMsg !== '' && <Text style={styles.ErrorText}>{errorMsg}</Text>}
    </View>
  )
})

export const OtpView = memo(Otp)
