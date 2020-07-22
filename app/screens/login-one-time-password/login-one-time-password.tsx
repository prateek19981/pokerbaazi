import * as React from 'react'
import {useEffect, useState} from 'react'
import {
  Clipboard,
  InteractionManager,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import styles from './login-one-time-password-styles'
import CardView from 'react-native-cardview'
import {useFocusEffect, useNavigation} from '@react-navigation/native'
import { palette } from '../../theme/palette'

export interface LoginOneTimePasswordScreenProps {
}

export const Otp = props => {
  const navigation = useNavigation()
  const {navigateToScreen = null, shouldAutoFocus = true} = props
  const autoFocus = React.useRef(null)
  const [flag, setFlag] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const setFocus = gotFocus => {
    setHasFocus(gotFocus)
  }
  const [input, setInput] = useState('')
  const [value, setValue] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const nextScreen = () => {
    navigation.navigate(navigateToScreen)
  }
  const [form, setFormState] = useState({
    otp: '',
  })

  const onSubmit = async () => {
    setErrorMsg('')
  }

  const isFocus = index => {
    return hasFocus && index === input.length
      ? {borderColor: '#041B67', borderBottomWidth: 1}
      : {borderBottomWidth: 1, borderColor: '#BFBFBF'}
  }

  const changeText = value => {
    flag && setFlag(false)
    if (/^\d*$/.test(value)) {
      setFormState({otp: value})
      setValue(value)
      setInput(value.split(''))
      if (value.length === 6) navigateToScreen && nextScreen()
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
    }, []),
  )

  const _onFocus = () => setFocus(true)

  const _onBlur = () => setFocus(false)

  const handleTouchStart = () => setFlag(true)

  return (
    <View style={styles.NumberView}>
      <View style={styles.HiddenTextInputContainer}>
        <TextInput
          selection={{start: value.length, end: value.length}}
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
          selectionColor={palette.black_0E}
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
export const LoginOneTimePassword: React.FunctionComponent<LoginOneTimePasswordScreenProps> = (props) => {
  const [timerValue, setTimerValue] = useState(25)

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
    <View style={styles.Wrapper}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={palette.blue_04}/>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.OtpNumberView}>
          <Text>OTP sent to 9090909090</Text>
        </View>
        <CardView cardElevation={10} cornerRadius={6} style={styles.otpContainer}>
          <Otp navigateToScreen={'DrawerNavigation'}/>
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
        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.BottomContainerView}
          onPress={() => console.warn('navigateToWebView')}
        >
          <Text style={styles.NeedHelpText}>Need Help?</Text>
          <Text style={styles.ContactUsText}>Contact us</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}
