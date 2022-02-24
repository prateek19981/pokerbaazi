import React, { useRef, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, ScrollView, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CardView,
  CustomSafeAreaView,
  ScreenHeader,
  Button,
  CustomImage,
  CustomTouchableOpacity,
} from '@components'
import { countryCode, Device, validate, images, TRACK_EVENTS, trackCustomEvent } from '@utils'
import { config } from '@config'
import { translate } from '@translate'
import { useStores } from '@models'

import { useRegisterHook } from '../guest-register/guest-register-hook'
import { styles } from './poker-school-guest-register.styles'

export interface PokerSchoolGuestRegisterProps {}

const CODE_LENGTH = { min: 5, max: 15 }
const PHONE_LENGTH = { min: 10, max: 10 }

const registrationConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: PHONE_LENGTH.min,
      maximum: PHONE_LENGTH.max,
      message: '^Invalid mobile number',
    },
  },
  username: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid username',
    },
    format: {
      pattern: '[a-zA-Z0-9]*[a-zA-Z][a-zA-Z0-9]*',
      flags: 'i',
      message: 'Invalid username',
    },
  },
}

const screenId = 'RegisterScreen'

export const PokerSchoolGuestRegister: React.FunctionComponent<PokerSchoolGuestRegisterProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const { isLoading, submitSignUpDetails, validationErrors } = useRegisterHook()

  const { addListenForOTP } = store.OtpStore
  const { registerScreen } = store.AppStaticConfigStore

  const [mobile, setMobile] = useState('')
  const [username, setUsername] = useState('')
  const [signUpCode, setSignUpCode] = useState('')

  const [signUpCodeEnabled, setSignUpCodeEnabled] = useState(false)

  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForUsername, setErrorMsgForUsername] = useState('')
  const [errorMsgForSignUpCode, setErrorMsgForSignUpCode] = useState('')

  const onChangeMobile = useRef(mobile => {
    if (/^\d*$/.test(mobile)) {
      setMobile(mobile)
    }
    setErrorMsgForMobile('')
  }).current

  const onChangeUsername = useRef(username => {
    if (username.match(/^[a-zA-Z0-9]*$/)) {
      setUsername(username)
      setErrorMsgForUsername('')
    }
  }).current

  const onChangeSignUpCode = useRef(signUpCode => {
    setSignUpCode(signUpCode)
    setErrorMsgForSignUpCode('')
  }).current

  const onPressSignUpCode = useRef(() => {
    setSignUpCodeEnabled(true)
  }).current

  const onPressContactUs = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: Device.isFull ? config.SUPPORT : config.SUPPORT_FREE,
      title: translate('auth.contactUs'),
    })
  }).current

  const onPressTermsAndConditions = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: Device.isSchool ? config.TERMS_OF_USE_SCHOOL : config.TERMS_OF_USE,
      title: translate('auth.termsAndCondition'),
    })
  }).current

  const onPressRegister = useRef(() => {
    navigation.navigate('PokerSchoolGuestLoginMobileNumber')
    trackCustomEvent(TRACK_EVENTS.LOGIN_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: translate('auth.login'),
        clicked_item_section: screenId,
      },
    )
  }).current

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(registrationConstraints, { mobile, username })
    if (error && (error.mobile || error.username)) {
      error.mobile && setErrorMsgForMobile(error.mobile[0])
      error.username && setErrorMsgForUsername(error.username[0])
    } else {
      // Form is validated, proceed next
      addListenForOTP()
      submitSignUpDetails(mobile, username.toLowerCase(), signUpCode, screenId)
    }
  }

  React.useEffect(() => {
    if (mobile && username && !isLoading && Object.keys(validationErrors).length === 0) {
      trackCustomEvent(TRACK_EVENTS.SIGN_UP_DETAILS_ENTERED, store.AuthStore,
        {
          clicked_item_text: translate('auth.registerButton'),
          clicked_item_section: "",
          invite_code_used: !!signUpCode || "",
          invite_code: signUpCode
        }
      )
    }
  }, [Object.keys(validationErrors).length])

  // edges={Device.isIOS ? ['bottom'] : []}
  return (
    <View style={styles.Container}>
      <ScreenHeader title={translate('auth.register')} />
      <KeyboardAvoidingView behavior={Device.isIOS ? 'padding' : null} style={styles.KeyboardContainer}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ScreenContainer}>
            <View style={styles.PokerSchoolLogoTextContainer}>
              <CustomImage style={styles.PokerSchoolLogo} source={images['poker-school-logo-register']} />
              <View style={styles.PokerSchoolTextContainer}>
                <Text style={styles.PokerSchoolText}>Poker School:</Text>
                <Text style={styles.PokerSchoolSubText}>Learn the game on the go!</Text>
              </View>
            </View>
            <Text style={styles.FirstGameText}>Your first game is less than a minute away</Text>
            <View style={styles.InputContainer}>
              <BetterInput
                placeholder={translate('auth.mobileNo')}
                keyboardType={'number-pad'}
                leftIcon={countryCode}
                maxLength={PHONE_LENGTH.max}
                returnKeyType={'next'}
                descriptiveText={translate('auth.otpMessage')}
                isError={errorMsgForMobile || validationErrors['phno']}
                errorText={errorMsgForMobile || validationErrors['phno']}
                value={mobile}
                onChangeText={onChangeMobile}
              />
              <View style={styles.PasswordInputContainer}>
                <BetterInput
                  placeholder={translate('auth.userName')}
                  value={username}
                  returnKeyType={signUpCodeEnabled ? 'next' : 'done'}
                  descriptiveText={translate('auth.userNameMessage')}
                  isError={errorMsgForUsername || validationErrors['username']}
                  errorText={errorMsgForUsername || validationErrors['username']}
                  onChangeText={onChangeUsername}
                  maxLength={CODE_LENGTH.max}
                />
              </View>
              <View style={styles.RegistrationButtonContainer}>
                <Button
                  title={translate('auth.registerButton')}
                  type='solid'
                  raised={true}
                  disabled={!mobile || !username || isLoading}
                  buttonStyle={styles.RegistrationButton}
                  titleStyle={styles.RegisterButtonText}
                  onPress={onSubmit}
                  loading={isLoading}
                />
              </View>
            </View>
            <CustomTouchableOpacity style={styles.TNCNavigation} onPress={onPressTermsAndConditions}>
              <Text style={styles.TermsTextOne}>
                By registering, I agree to PokerSchool <Text style={styles.TermsTextTwo}>T&Cs</Text>
              </Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity style={styles.NeedHelpContactNavigation} onPress={onPressContactUs}>
              <Text style={styles.NeedHelpText}>{translate('auth.needHelp')}</Text>
              <Text style={styles.ContactUsText}>{translate('auth.contactUs')}</Text>
            </CustomTouchableOpacity>
            <View style={styles.LoginContainer}>
              <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={onPressRegister}>
                <Text style={styles.LoginTextOne}>{translate('auth.alreadyUser')}</Text>
                <Text style={styles.LoginTextTwo}>{translate('auth.login')}</Text>
              </CustomTouchableOpacity>
            </View>
          </View>
          <CustomImage resizeMode={'contain'}
            style={styles.TopLeftBGImage}
            source={images['poker-school-heart-image']} />
          <CustomImage resizeMode={'contain'}
            style={styles.BottomRightBGImage}
            source={images['poker-school-coin-card']} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
