import React, { useEffect, useRef, useState } from 'react'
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

import { useRegisterHook } from './guest-register-hook'
import { makeStyles } from './guest-register.styles'
import { useTheme } from '@theme'

export interface GuestRegisterProps {}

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
      pattern: "[a-zA-Z0-9]*[a-zA-Z][a-zA-Z0-9]*",
      flags: "i",
      message: "Invalid username"
    }
  },
}

const screenId = 'RegisterScreen'

export const GuestRegister: React.FunctionComponent<GuestRegisterProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
      title: translate("auth.contactUs"),
    })
  }).current

  const onPressTermsAndConditions = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: Device.isSchool ? config.TERMS_OF_USE_SCHOOL : config.TERMS_OF_USE,
      title: translate("auth.termsAndCondition"),
    })
  }).current

  const onPressInvitedByFriend = useRef(() => {
    navigation.navigate('GuestRegisterInvite')
  }).current

  const onPressLogin = useRef(() => {
    navigation.navigate('GuestLoginMobileNumber')
    trackCustomEvent(TRACK_EVENTS.LOGIN_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: translate('auth.login'),
        clicked_item_section: screenId,
      }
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

  useEffect(() => {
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

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={translate('auth.register')} />
      <KeyboardAvoidingView behavior={Device.isIOS ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>

          <View style={styles.TitleContainer}>
            <CustomImage source={images[Device.isSchool ? 'image_register_learn' : 'image_register_wallet']} style={styles.TitleImage}/>
            <View style={styles.TitleTextContainer}>
              <Text style={styles.TitleText}>{registerScreen.title}</Text>
              <Text style={styles.SubTitleText}>{registerScreen.subTitle}</Text>
            </View>
          </View>

          <CardView style={styles.Form}>

            <View style={styles.Input}>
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
            </View>

            <View style={styles.Input}>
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

            {
              signUpCodeEnabled &&
              <View style={styles.Input}>
                <BetterInput
                  placeholder={translate('auth.signUpCode')}
                  value={signUpCode}
                  returnKeyType={'done'}
                  descriptiveText={translate('auth.signUpCodeMessage')}
                  isError={errorMsgForSignUpCode || validationErrors['signUpCode']}
                  errorText={errorMsgForSignUpCode || validationErrors['signUpCode']}
                  onChangeText={onChangeSignUpCode}
                />
              </View>
            }

            <View style={styles.RegistrationButton}>
              <Button
                title={translate('auth.registerButton')}
                type="solid"
                raised={true}
                disabled={!mobile || !username || isLoading}
                buttonStyle={styles.RegistrationButtonContainer}
                disabledStyle={styles.RegistrationButtonContainerDisabled}
                titleStyle={styles.RegisterButtonText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>

            {
              !Device.isSchool && !signUpCodeEnabled &&
              <CustomTouchableOpacity style={styles.SignUpCodeButton} onPress={onPressSignUpCode}>
                <Text style={styles.SignUpCode}>{translate('auth.haveSignUpCode')}</Text>
              </CustomTouchableOpacity>
            }

            {Device.isFull && (
              <CustomTouchableOpacity style={styles.TNCButton} onPress={onPressTermsAndConditions}>
                <Text style={styles.TermsTextOne}>
                  By registering, I agree to PokerBaazi's <Text style={styles.TermsTextTwo}>T&Cs</Text>
                </Text>
              </CustomTouchableOpacity>
            )}

          </CardView>

          <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={onPressContactUs}>
            <Text style={styles.ContactTextOne}>{translate('auth.needHelp')}</Text>
            <Text style={styles.ContactTextTwo}>{translate('auth.contactUs')}</Text>
          </CustomTouchableOpacity>

          <View style={styles.LoginContainer}>

            {
              !Device.isSchool
                ? (
                    <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={onPressInvitedByFriend}>
                      <Text style={styles.LoginTextOne}>{translate('auth.invitedByFriend')}</Text>
                      <Text style={styles.LoginTextTwo}>{translate('auth.enterCode')}</Text>
                    </CustomTouchableOpacity>
                  )
                : <View/>
            }

            <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={onPressLogin}>
              <Text style={styles.LoginTextOne}>{translate('auth.alreadyUser')}</Text>
              <Text style={[styles.LoginTextTwo, styles.LoginTextPosition]}>{translate('auth.login')}</Text>
            </CustomTouchableOpacity>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomSafeAreaView>
  )
})
