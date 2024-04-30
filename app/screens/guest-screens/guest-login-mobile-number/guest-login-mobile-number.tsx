import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, Keyboard, View } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useIsFocused } from '@react-navigation/native'

import {
  CustomFastText,
  CustomImage,
  CustomKeyboardAvoidingView,
  CustomPressable,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  ScreenHeader,
  TruecallerAuth,
} from '@components'
import {
  addLoginEvent,
  addRegisterEvent,
  animateTiming,
  countryCode,
  Device,
  FlowType,
  images,
  MfaType,
  SignInMethods,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackEventCleverTap,
  validate,
} from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'

import { styles } from './guest-login-mobile-number.styles'
import { getImage } from '@assets'

interface Props {
  navigation: any
  route: any
}

const MAX_LENGTH = 10
const screenId = 'GuestLoginMobileNumberNew'

const signInConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: 10,
      maximum: 10,
      message: '^Invalid mobile number',
    },
  }
}

export const GuestLoginMobileNumber: React.FunctionComponent<Props> = observer((props) => {
  const { navigation, route } = props

  const store = useStores()
  const isFocused = useIsFocused()

  const { referralCode = '' } = store.AuthStore

  const [isLoading, setLoading] = useState<boolean>(false)
  const [mobile, setMobile] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [truecallerLoading, setTruecallerLoading] = useState(false)
  const [inviteCode, setInviteCode] = useState('')
  const Container = isFocused ? CustomKeyboardAvoidingView : View

  const { signUpCode = '' } = route?.params || {}

  const keyboardStatus = useSharedValue(0, true)

  const listeners = useRef({
    keyboardShowListener: null,
    keyboardHideListener: null,
  }).current

  const imageStyle = useAnimatedStyle(() => {
    return { opacity: 1 - keyboardStatus.value }
  })

  const imageLogoStyle = useAnimatedStyle(() => {
    return { opacity: keyboardStatus.value }
  })

  const animateViews = useRef((keyboardOpening: boolean, event: { duration:number }) => {
    animateTiming(keyboardStatus, keyboardOpening ? 1 : 0, { duration: event.duration })
  }).current

  const submitLoginDetails = async (phone: string) => {
    setLoading(true)
    try {
      const apiStatus = await store.AuthStore.signInSendOtp(phone, countryCode)
      setLoading(false)
      if (apiStatus && typeof apiStatus === 'object' && 'mfa_flow' in apiStatus) {
        if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          if (apiStatus.flowType && apiStatus.flowType === FlowType.SignUpOTP) {
            const sendOtpStatus = store.AuthStore.signInSendOtp(phone, countryCode, false)
            navigation.navigate('GuestOneTimePassword', {
              flowType: FlowType.SignUpOTP,
              mfaType: MfaType.CustomMfa,
              phoneNo: phone,
              inviteCode: referralCode,
              emailSent: !!sendOtpStatus?.emailSent
            })
          }
          else {
            navigation.navigate('GuestOneTimePassword', {
              flowType: FlowType.SignInOtp,
              mfaType: MfaType.CustomMfa,
              phoneNo: phone,
              emailSent: !!apiStatus?.emailSent
            })
          }
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          navigation.navigate('GuestOneTimePassword', {
            flowType: FlowType.SignInOtp,
            mfaType: MfaType.FirebaseMfa,
            phoneNo: phone,
          })
        }
      } else if (apiStatus && 'errCode' in apiStatus) {
        if (apiStatus.errCode === 124) {
          navigation.navigate('GuestLoginCredentials')
        }
      } else {
        setLoading(false)
      }
    } catch (error) {
      setLoading(false)
    }
  }

  const onSubmit = async () => {
    const error = validate(signInConstraints, { mobile })
    if (error?.mobile) {
      setErrorMsgForMobile(error.mobile[0])
    } else {
      Keyboard.dismiss()
      trackCustomEventFirebase(TRACK_EVENTS.LOGIN_MOBILE_ENTERED, store.AuthStore, {
        clicked_item_text: 'Start Playing Securely',
        clicked_item_section: screenId,
      })
      store.OtpStore.startListeningForOTP()
      submitLoginDetails(mobile)
    }
  }

  const onPressTermsAndConditions = useRef(() => {
    navigation.navigate('GuestBrowserView', {
      uri: Device.isSchool ? config.TERMS_OF_USE_SCHOOL : config.TERMS_OF_USE,
      title: translate("auth.termsAndCondition"),
    })
  }).current

  const goToContactUs = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.PRE_LOGIN_FAQ_CLICKED, store.AuthStore)
    navigation.navigate('GuestBrowserView', {
      uri: Device.isFull ? config.SUPPORT_PRE_LOGIN : config.SUPPORT_FREE,
      title: translate("auth.contactUs"),
      showHeader: true,
      avoidKeyboard: Device.isAndroid

    })
  }).current

  const handleTextChange = useRef((text: string) => {
    setErrorMsgForMobile('')
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
  }).current

  const handleTrueCallerLogin = async(userData: ObjectType) => {
    setTruecallerLoading(true)
    trackCustomEventFirebase(TRACK_EVENTS.TRUECALLER_ACCEPTED, store.AuthStore)

    const result = await store.AuthStore.signInTrueCaller(userData)

    if (result?.success) {
      if (result?.authType === 'login') {
        addLoginEvent(SignInMethods.SignInTrueCaller)
      } else {
        store.AppStateStore.setAppSessionCount(0)
        addRegisterEvent(SignInMethods.SignInTrueCaller)
      }
    }
    setTruecallerLoading(false)
  }

  const cancelInviteCode = () => {
    Alert.alert(
      translate('auth.cancelInviteCodeHeader'),
      translate('auth.cancelInviteCodeMessage'), [{
        text: "Cancel",
        style: "default",
        onPress: () => null
      },
      {
        text: "Remove",
        style: 'destructive',
        onPress: () => {
          setInviteCode('')
          store.AuthStore.setReferralCode('')
        }
      }]
    )
  }

  useEffect(() => {
    (async () => {
      if (isFocused) {
        Keyboard.dismiss()

        if (Device.isIOS) {
          listeners.keyboardShowListener = Keyboard.addListener('keyboardWillShow', (event) => animateViews(true, event))
          listeners.keyboardHideListener = Keyboard.addListener('keyboardWillHide', (event) => animateViews(false, event))
        } else {
          listeners.keyboardShowListener = Keyboard.addListener('keyboardDidShow', (event) => animateViews(true, event))
          listeners.keyboardHideListener = Keyboard.addListener('keyboardDidHide', (event) => animateViews(false, event))
        }
      } else {
        listeners.keyboardShowListener?.remove()
        listeners.keyboardHideListener?.remove()
      }
    })()

  }, [isFocused])

  useEffect(() => {
    if (signUpCode) {
      setInviteCode(signUpCode)
      store.AuthStore.setReferralCode(signUpCode)
      trackEventCleverTap(TRACK_EVENTS.INVITE_CODE_APPLIED_DEEPLINK, store.AuthStore, {
        invite_code: signUpCode || ''
      })
    }
  }, [signUpCode, route?.params])

  useEffect(() => {
    (async () => {
      const mobile = await store.AuthStore.getLastMobile()
      setMobile(mobile || '')
    })()

    return () => {
      listeners.keyboardShowListener?.remove()
      listeners.keyboardHideListener?.remove()
    }
  }, [])

  return (
    <View style={styles.BackgroundImageContainer}>
      <Container style={styles.KeyboardContainer} behavior={'padding'}>
        <ScreenHeader containerStyle={styles.ScreenHeader} centerComponent={<></>}/>
        <View style={styles.Container}>
          <CustomTouchableOpacity style={styles.BgImageContainer} activeOpacity={1} onPress={() => Keyboard.dismiss()}>
            <Reanimated.View style={[styles.BrandLogoContainer, imageStyle]}>
              <CustomImage resizeMode={'contain'} source={getImage('shahid_cards_pb_logo')} style={styles.TitleImage} />
            </Reanimated.View>
            <Reanimated.View style={[styles.TitleLogoContainer, imageLogoStyle]}>
              <CustomImage resizeMode={'contain'} source={images.logo_pb_white_white} style={styles.TitleLogo} />
              <CustomFastText style={styles.SubLogoText}>India's Biggest Poker Platform</CustomFastText>
            </Reanimated.View>
          </CustomTouchableOpacity>

          {
            truecallerLoading
              ? <View style={styles.ActivityIndicator}>
                <ActivityIndicator
                  animating={true}
                  hidesWhenStopped={true}
                  color={colors.palette.white}
                  size="large"
                />
              </View>
              : <View style={styles.LoginContainer}>
                <View>
                  <View style={styles.InputContainer}>
                    <View style={styles.CountryCodeContainer}>
                      <CustomText style={styles.CountryCode}>{countryCode}</CustomText>
                    </View>
                    <CustomTextInput
                      placeholder={'Enter Mobile number'}
                      placeholderTextColor={colors.palette.greyCC}
                      keyboardType={'number-pad'}
                      onChangeText={handleTextChange}
                      style={[styles.NumberInput, styles.InputCommonText]}
                      maxLength={MAX_LENGTH}
                      autoFocus={false}
                      value={mobile}
                    />
                  </View>
                  <View style={styles.ReceiveOTPContainer}>
                    <CustomText style={styles.DescriptiveText}>{translate('auth.youWillReceiveOtp')}</CustomText>
                    {errorMsgForMobile ? <CustomText style={styles.ErrorText}>{errorMsgForMobile}</CustomText> : null}
                    { inviteCode
                      ? <CustomTouchableOpacity style={styles.InviteCodeContainer} onPress={cancelInviteCode} hitSlop={styles.InviteCodeHitSlop}>
                          <CustomText style={styles.InviteCodeText}>{inviteCode}</CustomText>
                          <CustomImage source={images['cancel_blue']} style={styles.CancelIcon} />
                        </CustomTouchableOpacity>
                      : null
                    }
                  </View>
                  <CustomPressable style={styles.StartButtonContainer} onPress={onSubmit} debounceDelay={2000} disabled={isLoading}>
                    {
                      isLoading
                        ? <ActivityIndicator color={colors.palette.white} />
                        : <CustomText style={styles.NextText}>{translate("auth.startPlayingSecurely")}</CustomText>
                    }
                  </CustomPressable>

                  <TruecallerAuth onSubmit={handleTrueCallerLogin}/>

                  <CustomTouchableOpacity style={styles.FooterContainer} hitSlop={styles.RegisterBtnHitSlop} onPress={onPressTermsAndConditions}>
                    <CustomText style={styles.NotMemberText}>By registering, I agree to PokerBaazi’s</CustomText>
                    <CustomText style={styles.RegisterText}> T&Cs</CustomText>
                  </CustomTouchableOpacity>

                </View>
                <View style={styles.BottomActionContainer}>
                  <CustomTouchableOpacity style={styles.LeftActionContainer} onPress={goToContactUs}>
                    <CustomText style={[styles.ContactTextOne, styles.LeftAlign]}>{translate('auth.needHelp')}</CustomText>
                    <CustomText style={[styles.ContactTextTwo, styles.LeftAlign]}>{translate("auth.contactUs")}</CustomText>
                  </CustomTouchableOpacity>
                  <CustomTouchableOpacity style={styles.RightActionContainer} onPress={() => navigation.navigate('GuestLoginCredentials')}>
                    <CustomText style={[styles.ContactTextOne, styles.RightAlign]}>{translate("auth.loginUsing")}</CustomText>
                    <CustomText style={[styles.ContactTextTwo, styles.RightAlign]}>{translate("auth.password")}</CustomText>
                  </CustomTouchableOpacity>
                </View>
              </View>
          }
        </View>
      </Container>
    </View>
  )
})
