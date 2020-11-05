import * as React from 'react'
import { useEffect, useState } from 'react'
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
import { styles } from './guest-one-time-password.styles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { CardView, ScreenHeader } from '../../components'
import { useStores } from '@models'

export interface LoginOneTimePasswordScreenProps {
  route: any
}

export const Otp = (props) => {
  const { shouldAutoFocus = true, username = '', password = '' } = props
  const store = useStores()
  const authDetails = store.AuthDetails
  const autoFocus = React.useRef(null)
  const [flag, setFlag] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const setFocus = gotFocus => {
    setHasFocus(gotFocus)
  }
  const [input, setInput] = useState('')
  const [value, setValue] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const isFocus = (index) => {
    return hasFocus && index === input.length
      ? { borderColor: '#041B67', borderBottomWidth: 1 }
      : { borderBottomWidth: 1, borderColor: '#BFBFBF' }
  }

  const changeText = (value) => {
    flag && setFlag(false)
    if (/^\d*$/.test(value)) {
      setValue(value)
      setInput(value.split(''))
      if (value.length === 6) authDetails.login(username, password)
    }
    setErrorMsg('')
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
        />
      </View>
      {flag && (
        <TouchableOpacity onPress={copyClipboard} style={styles.ContextClickableView}>
          <Text style={styles.PasteText}>Paste</Text>
          <View style={styles.ContextText}/>
        </TouchableOpacity>
      )}
      <View style={styles.EnterTextView}>
        <Text style={styles.EnterText}>Enter the OTP you received</Text>
      </View>
      <View style={styles.ContainerView}>
        <View style={styles.TextOutput}>
          {[1, 2, 3, 4, 5, 6].map((elem, index) => {
            return (
              <View key={index} style={[styles.OutputView, isFocus(index)]}>
                <Text style={styles.OutputText}>{input[index]}</Text>
              </View>
            )
          })}
        </View>
      </View>
      {errorMsg !== '' && <Text style={styles.ErrorText}>{errorMsg}</Text>}
    </View>
  )
}

export const GuestOneTimePassword: React.FunctionComponent<LoginOneTimePasswordScreenProps> = ({ route }) => {
  const [timerValue, setTimerValue] = useState(25)
  const { username = '', password = '' } = route.params
  const navigation = useNavigation()
  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'One time password'}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        // keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
        <ScrollView contentContainerStyle={styles.ContentContainer}>
          <View style={styles.OtpNumberView}>
            <Text>OTP sent to 9090909090</Text>
          </View>
          <CardView style={styles.OtpContainer}>
            <Otp username={username} password={password}/>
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
              <TouchableOpacity activeOpacity={0.6}>
                <Text style={styles.ResendOtpText}>Resend OTP</Text>
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity activeOpacity={0.6} style={styles.BottomContainerView} onPress={goToContactUs}>
            <Text style={styles.NeedHelpText}>Need Help?</Text>
            <Text style={styles.ContactUsText}>Contact us</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}
