import React, { useEffect, useState } from 'react'
import {
  Clipboard,
  InteractionManager,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { colors } from '@theme'
import { config } from '@config'
import { FlowType, images, MfaType } from '@utils'
import { useStores } from '@models'

import { useGuestOTPHook } from '../guest-one-time-password/guest-one-time-password-hook'
import { ActivateLegacyReponse } from '../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'

import { styles } from './poker-school-guest-one-time-password.styles'
import { translate } from '@translate'

export interface PokerSchoolLoginOneTimePasswordScreenProps {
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

export const PokerSchoolOtp = (props) => {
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
    <View style={styles.NumberContainer}>
      <View style={styles.HiddenTextInputContainer}>
        <TextInput
          selection={{ start: value.length, end: value.length }}
          style={styles.TextInput}
          maxLength={6}
          keyboardType='number-pad'
          onChangeText={changeText}
          onFocus={_onFocus}
          onBlur={_onBlur}
          textContentType='oneTimeCode'
          caretHidden={true}
          value={value}
          keyboardAppearance='dark'
          ref={autoFocus}
          contextMenuHidden={true}
          selectionColor={colors.palette.black0E}
          selectTextOnFocus={false}
          onTouchStart={handleTouchStart}
          underlineColorAndroid='transparent'
        />
      </View>
      {flag && (
        <TouchableOpacity onPress={copyClipboard} style={styles.ContextClickableView}>
          <Text style={styles.PasteText}>Paste</Text>
          <View style={styles.ContextText} />
        </TouchableOpacity>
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

export const PokerSchoolGuestOneTimePassword: React.FunctionComponent<PokerSchoolLoginOneTimePasswordScreenProps> = observer(({ route }) => {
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
      <ScreenHeader title={'One time password'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardContainer}
      >
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <ScrollView contentContainerStyle={styles.ScrollContainer}>
            <View style={styles.ScreenContainer}>
              <View style={styles.PokerSchoolLogoTextContainer}>
                <CustomImage style={styles.PokerSchoolLogo}
                  resizeMode={'contain'}
                  source={images['poker_school_otp_image']} />
                <View style={styles.OtpNumber}>
                  <Text>{`OTP sent to ${phoneNo}`}</Text>
                </View>
              </View>
              <View style={styles.OtpContainer}>
                <PokerSchoolOtp onSubmit={submit} otp={otp} setOTP={setOTP} />
              </View>
              <View style={styles.ResendOTPContainer}>
                <Text style={styles.NoOtpText}>Didn't receive OTP ? </Text>
                {timerValue > 0 ? (
                  <>
                    <Text style={styles.NoOtpText}>Request for a new one in </Text>
                    <Text style={styles.TimerText}>{timerValue} Seconds.</Text>
                  </>
                ) : (
                  <CustomTouchableOpacity onPress={onResendOtpPress}>
                    <Text style={styles.ResendOtpText}>Resend OTP</Text>
                  </CustomTouchableOpacity>
                )}
              </View>
              <CustomTouchableOpacity style={styles.NeedHelpContactNavigation} onPress={goToContactUs}>
                <Text style={styles.NeedHelpText}>{translate('auth.needHelp')}</Text>
                <Text style={styles.ContactUsText}>{translate('auth.contactUs')}</Text>
              </CustomTouchableOpacity>
            </View>
            <CustomImage resizeMode={'contain'}
              style={styles.TopLeftBGImage}
              source={images['poker_school_heart_image']} />
            <CustomImage resizeMode={'contain'}
              style={styles.BottomRightBGImage}
              source={images['poker_school_coin_card']} />
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </View>
  )
})
