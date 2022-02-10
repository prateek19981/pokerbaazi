import React, { useEffect, useState } from 'react'
import { Clipboard, InteractionManager, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { colors, useTheme } from '@theme'
import { config } from '@config'
import { FlowType, MfaType } from '@utils'
import { useStores } from '@models'

import { useGuestOTPHook } from './guest-one-time-password-hook'
import { ActivateLegacyReponse } from '../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'

import { makeStyles } from './guest-one-time-password.styles'

export interface LoginOneTimePasswordScreenProps {
  route: {
    params: {
      flowType: FlowType,
      mfaType: MfaType,
      phoneNo: string,
      creds: any
      userInfo?: ActivateLegacyReponse
    }
  }
}

export const Otp = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { shouldAutoFocus = true, labelStyle = {}, label = '' } = props
  const autoFocus = React.useRef(null)
  const [flag, setFlag] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const setFocus = gotFocus => {
    setHasFocus(gotFocus)
  }
  const [value, setValue] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const changeText = (value) => {
    flag && setFlag(false)
    if (/^\d*$/.test(value)) {
      setValue(value)
      props.onChange && props.onChange(value)
      if (value.length === 6) {
        props.onSubmit && props.onSubmit(value)
      }
    }
    setErrorMsg('')
  }

  useEffect(() => {
    return () => props.setOTP('')
  }, [])

  useEffect(() => {
    props.otp && changeText(props.otp)
  }, [props.otp])

  const isFocus = (index) => {
    return hasFocus && index === value.length
      ? { borderColor: '#041B67', borderBottomWidth: 1 }
      : { borderBottomWidth: 1, borderColor: '#BFBFBF' }
  }

  const copyClipboard = async () => {
    const clipboardContent = await Clipboard.getString()
    let trimmedClipboardContent = clipboardContent.trim()

    if (trimmedClipboardContent.length === 0) {
      setFlag(false)
    }

    for (let i = 0; i < 6; i++) {
      if (trimmedClipboardContent[i] === 'e') {
        trimmedClipboardContent = ''
        setFlag(false)
        break
      }
    }
    trimmedClipboardContent.length !== 0 && changeText(trimmedClipboardContent.substring(0, 6))

    setFlag(false)
  }

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        shouldAutoFocus && autoFocus.current.focus()
      })

      return () => task.cancel()
    }, [shouldAutoFocus]),
  )

  const _onFocus = () => setFocus(true)

  const _onBlur = () => setFocus(false)

  const handleTouchStart = () => setFlag(true)

  return (
    <View style={styles.NumberView}>
      <View style={styles.HiddenTextInputContainer}>
        <TextInput
          selection={{ start: value.length, end: value.length }}
          style={styles.TextInput}
          maxLength={6}
          keyboardType="number-pad"
          onChangeText={changeText}
          onFocus={_onFocus}
          onBlur={_onBlur}
          textContentType="oneTimeCode"
          caretHidden={true}
          value={value}
          keyboardAppearance="dark"
          ref={autoFocus}
          contextMenuHidden={true}
          selectionColor={colors.palette.black0E}
          selectTextOnFocus={false}
          onTouchStart={handleTouchStart}
          underlineColorAndroid="transparent"
        />
      </View>
      {flag && (
        <CustomTouchableOpacity onPress={copyClipboard} style={styles.ContextClickableView}>
          <Text style={styles.PasteText}>Paste</Text>
          <View style={styles.ContextText}/>
        </CustomTouchableOpacity>
      )}
      <View style={[styles.EnterTextView, labelStyle]}>
        <Text style={styles.EnterText}>{label || 'Enter the OTP you received'}</Text>
      </View>
      <View style={styles.ContainerView}>
        <View style={styles.TextOutput}>
          {[1, 2, 3, 4, 5, 6].map((elem, index) => {
            return (
              <View key={index} style={[styles.OutputView, isFocus(index)]}>
                <Text style={styles.OutputText}>{value[index]}</Text>
              </View>
            )
          })}
        </View>
      </View>
      {errorMsg !== '' && <Text style={styles.ErrorText}>{errorMsg}</Text>}
    </View>
  )
}

export const GuestOneTimePassword: React.FunctionComponent<LoginOneTimePasswordScreenProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()
  const { removeListenForOTP, otp, setOTP } = rootStore.OtpStore
  const [timerValue, setTimerValue] = useState(25)
  const { flowType, mfaType, phoneNo, creds, userInfo } = route.params
  const { submit, resendOtp, isLoading } = useGuestOTPHook(flowType, mfaType, creds, phoneNo, userInfo)

  const navigation = useNavigation()
  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: config.SUPPORT,
      title: 'Contact Us',
    })
  }

  useEffect(() => {
    let timerInterval
    if (timerValue > 0) {
      timerInterval = setTimeout(() => {
        setTimerValue(timerValue - 1)
      }, 1000)
    }
    return () => {
      clearTimeout(timerInterval)
    }
  }, [timerValue])

  useEffect(() => {
    return () => removeListenForOTP()
  }, [])

  const onResendOtpPress = () => {
    setTimerValue(25)
    resendOtp()
  }
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'One time password'}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        // keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <ScrollView contentContainerStyle={styles.ContentContainer}>
            <View style={styles.OtpNumberView}>
              <Text style={styles.OtpNumberViewText}>{`OTP sent to ${phoneNo}`}</Text>
            </View>
            <CardView style={styles.OtpContainer}>
              <Otp onSubmit={submit} otp={otp} setOTP={setOTP} />
            </CardView>
            <View style={styles.MiddleContainer}>
              <Text style={styles.NoOtpText}>Didn't receive OTP ? </Text>
              {timerValue > 0 ? (
                <>
                  <Text style={styles.NoOtpText}>Request for a new one in </Text>
                  <View style={styles.TimerView}>
                    <Text style={styles.TimerText}>{timerValue} Seconds.</Text>
                  </View>
                </>
              ) : (
                <CustomTouchableOpacity onPress={onResendOtpPress}>
                  <Text style={styles.ResendOtpText}>Resend OTP</Text>
                </CustomTouchableOpacity>
              )}
            </View>
            <CustomTouchableOpacity style={styles.BottomContainerView} onPress={goToContactUs}>
              <Text style={styles.NeedHelpText}>Need Help?</Text>
              <Text style={styles.ContactUsText}>Contact us</Text>
            </CustomTouchableOpacity>
          </ScrollView>
        )
        }
      </KeyboardAvoidingView>
    </View>
  )
})
