import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Alert, EmitterSubscription, Keyboard, StatusBar, View } from 'react-native'
import Reanimated, { FadeInLeft, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useIsFocused } from '@react-navigation/native'

import { AnimationType, CustomFastText, CustomImage, CustomKeyboardAvoidingView, CustomPressable, CustomTextInput, CustomTouchableOpacity, ScreenHeader, TruecallerAuth } from '@components'
import { addLoginEvent, addRegisterEvent, animateTiming, countryCode, Device, FlowType, images, MfaType, SignInMethods, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, validate } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'
import { getImage } from '@assets'

import { styles } from './guest-login-mobile-number.styles'

interface GuestLoginMobileNumberProps {
  navigation: NativeStackNavigationProp<never>
  route: {
    params: {
      signUpCode: string
    }
  }
}

type KeyboardListeners = {
  keyboardShowListener: EmitterSubscription | null
  keyboardHideListener: EmitterSubscription | null
}

const MAX_LENGTH = 10
const screenId = 'GuestLoginMobileNumberNew'

const signInConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: 10,
      maximum: 10,
      message: '^Invalid mobile number'
    }
  }
}

export const GuestLoginMobileNumber: React.FunctionComponent<GuestLoginMobileNumberProps> = observer((props) => {
  const { navigation, route } = props

  const store = useStores()
  const isFocused = useIsFocused()

  const { referralCode = '' } = store.AuthStore
  const { guestScreensConfig } = store.AppStaticConfigStore

  const [isLoading, setLoading] = useState<boolean>(false)
  const [mobile, setMobile] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [trueCallerLoading, setTrueCallerLoading] = useState(false)
  const [inviteCode, setInviteCode] = useState('')
  const Container = isFocused ? CustomKeyboardAvoidingView : View

  const { signUpCode = '' } = route?.params || {}

  const keyboardStatus = useSharedValue(0)

  const listeners = useRef<KeyboardListeners>({
    keyboardShowListener: null,
    keyboardHideListener: null
  }).current

  const imageStyle = useAnimatedStyle(() => ({ opacity: 1 - keyboardStatus.value }))

  const imageLogoStyle = useAnimatedStyle(() => ({ opacity: keyboardStatus.value }))

  const animateViews = useRef((keyboardOpening: boolean, event: { duration: number }) => {
    animateTiming(keyboardStatus, keyboardOpening ? 1 : 0, { duration: event.duration })
  }).current

  const submitLoginDetails = useCallback(async (phone: string): Promise<void> => {
    setLoading(true)
    try {
      const apiStatus = await store.AuthStore.signInSendOtp(Number(phone), countryCode)
      setLoading(false)
      if (apiStatus && typeof apiStatus === 'object' && 'mfa_flow' in apiStatus) {
        if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          if (apiStatus.flowType && apiStatus.flowType === FlowType.SignUpOTP) {
            const sendOtpStatus: { emailSent: string } = await store.AuthStore.signInSendOtp(Number(phone), countryCode, false)
            navigation.navigate('GuestOneTimePassword', {
              flowType: FlowType.SignUpOTP,
              mfaType: MfaType.CustomMfa,
              phoneNo: phone,
              inviteCode: referralCode,
              emailSent: !!sendOtpStatus?.emailSent
            })
          } else {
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
            phoneNo: phone
          })
        }
      } else if (apiStatus && 'errCode' in apiStatus) {
        if (apiStatus.errCode === 124) {
          store.OtpStore.stopListeningForOTP()
          navigation.navigate('GuestLoginCredentials')
        }
      } else {
        setLoading(false)
      }
    } catch {
      setLoading(false)
    }
  }, [navigation, referralCode, store.AuthStore, store.OtpStore])

  const onSubmit = useCallback(() => {
    const error = validate(signInConstraints, { mobile })
    if (error?.mobile) {
      setErrorMsgForMobile(String(error.mobile[0]))
    } else {
      Keyboard.dismiss()
      trackCustomEventFirebase(TRACK_EVENTS.LOGIN_MOBILE_ENTERED, store.AuthStore, {
        clicked_item_text: 'Start Playing Securely',
        clicked_item_section: screenId
      })
      store.OtpStore.startListeningForOTP()
      submitLoginDetails(mobile)
    }
  }, [mobile, store.AuthStore, store.OtpStore, submitLoginDetails])

  const onPressTermsAndConditions = useRef(() => {
    navigation.navigate('GuestBrowserView', {
      uri: Device.isSchool ? config.TERMS_OF_USE_SCHOOL : config.TERMS_OF_USE,
      title: translate('auth.termsAndCondition')
    })
  }).current

  const goToContactUs = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.PRE_LOGIN_FAQ_CLICKED, store.AuthStore)
    navigation.navigate('GuestBrowserView', {
      uri: Device.isFull ? config.SUPPORT_PRE_LOGIN : config.SUPPORT_FREE,
      title: translate('auth.contactUs'),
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

  const handleTrueCallerLogin = async (userData: Record<string, string | null | number | undefined>): Promise<void> => {
    setTrueCallerLoading(true)
    trackCustomEventFirebase(TRACK_EVENTS.TRUECALLER_ACCEPTED, store.AuthStore)

    const result = await store.AuthStore.signInTrueCaller(userData)

    if (result?.success) {
      if (result?.authType === 'login') {
        addLoginEvent(SignInMethods.SignInTrueCaller)
      } else {
        store.AppStateStore.setAppSessionCount(0)
        addRegisterEvent(SignInMethods.SignInTrueCaller)
      }
      store.BiometricsStore.showBottomDialog(true)
    }
    setTrueCallerLoading(false)
  }

  const cancelInviteCode = useCallback(() => {
    Alert.alert(translate('auth.cancelInviteCodeHeader'), translate('auth.cancelInviteCodeMessage'), [
      {
        text: 'Cancel',
        style: 'default',
        onPress: (): null => null
      },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: (): void => {
          setInviteCode('')
          store.AuthStore.setReferralCode('')
        }
      }
    ])
  }, [store.AuthStore])

  useEffect(() => {
    ((): void => {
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
  }, [animateViews, isFocused, listeners])

  const TermsComponent = useMemo(() => (
    <CustomTouchableOpacity style={styles.FooterContainer} hitSlop={styles.RegisterBtnHitSlop} onPress={onPressTermsAndConditions}>
      <CustomFastText style={styles.NotMemberText}>
        {guestScreensConfig?.addictiveWarningMessage}{'\n'}
        {guestScreensConfig?.tncAgreementMessage}
        <CustomFastText style={[styles.NotMemberText, styles.RegisterText]}>{' T&Cs'}</CustomFastText>
      </CustomFastText>
    </CustomTouchableOpacity>
  ), [onPressTermsAndConditions, guestScreensConfig])

  const FooterComponent = useMemo(() => (
    <View style={styles.BottomActionContainer} pointerEvents={'box-none'}>
      <CustomTouchableOpacity style={styles.LeftActionContainer} onPress={goToContactUs}>
        <CustomFastText style={[styles.ContactTextOne, styles.LeftAlign]}>{translate('auth.needHelp')}</CustomFastText>
        <CustomFastText style={[styles.ContactTextTwo, styles.LeftAlign]}>{translate('auth.contactUs')}</CustomFastText>
      </CustomTouchableOpacity>
      <CustomTouchableOpacity style={styles.RightActionContainer} onPress={() => navigation.navigate('GuestLoginCredentials')}>
        <CustomFastText style={[styles.ContactTextOne, styles.RightAlign]}>{translate('auth.loginUsing')}</CustomFastText>
        <CustomFastText style={[styles.ContactTextTwo, styles.RightAlign]}>{translate('auth.password')}</CustomFastText>
      </CustomTouchableOpacity>
    </View>
  ), [goToContactUs, navigation])

  const PhoneComponent = useMemo(() => (
    <View style={styles.NumberInputContainer}>
      <CustomTextInput
        placeholder={'Enter Mobile number'}
        placeholderTextColor={colors.palette.grey86}
        keyboardType={'number-pad'}
        value={mobile}
        onChangeText={handleTextChange}
        style={styles.NumberInput}
        maxLength={MAX_LENGTH}
        autoFocus={false}
        autoCorrect={false}
      />
      <View style={styles.CountryCodeContainer}>
        <CustomFastText style={styles.CountryCode}>{countryCode}</CustomFastText>
      </View>
    </View>
  ), [handleTextChange, mobile])

  const InviteComponent = useMemo(() => (
    <View style={styles.InviteCodeContainer}>
      {inviteCode
        ? (
          <CustomPressable
            entering={FadeInLeft.springify()}
            animated={true}
            useRn={false}
            animationType={AnimationType.OPACITY}
            style={styles.InviteCodePressable}
            onPress={cancelInviteCode}
            hitSlop={styles.InviteCodeHitSlop}
          >
            <CustomFastText style={styles.InviteCodeText}>{inviteCode}</CustomFastText>
            <CustomImage source={getImage('cancel_blue_solid')} style={styles.CancelIcon} />
          </CustomPressable>
        )
        : null}
    </View>
  ), [cancelInviteCode, inviteCode])

  const SubmitComponent = useMemo(() => (
    <CustomPressable style={styles.StartButtonContainer} onPress={onSubmit} debounceDelay={2000} disabled={isLoading}>
      {isLoading
        ? (
          <ActivityIndicator color={colors.palette.white} />
        )
        : (
          <CustomFastText style={styles.NextText}>{translate('auth.startPlayingSecurely')}</CustomFastText>
        )}
    </CustomPressable>
  ), [isLoading, onSubmit])

  const HelperComponent = useMemo(() => (
    <View style={styles.ReceiveOTPContainer}>
      <CustomFastText style={[styles.HelperText, styles.DescriptiveText]}>{translate('auth.youWillReceiveOtp')}</CustomFastText>
      {errorMsgForMobile ? <CustomFastText style={[styles.HelperText, styles.ErrorText]}>{errorMsgForMobile}</CustomFastText> : null}
    </View>
  ), [errorMsgForMobile])

  const ImageComponent = useMemo(() => (
    <CustomTouchableOpacity style={styles.BgImageContainer} activeOpacity={1} onPress={() => Keyboard.dismiss()}>
      <Reanimated.View style={[styles.BrandLogoContainer, imageStyle, trueCallerLoading ? styles.BrandLogoContainerMB : styles.BrandLogoContainerMB0]}>
        <CustomImage contentFit={'contain'} source={getImage('shahid_cards_pb_logo')} style={styles.TitleImage} />
      </Reanimated.View>
      <Reanimated.View style={[styles.TitleLogoContainer, imageLogoStyle]}>
        <CustomImage contentFit={'contain'} source={images.logo_pb_white_white} style={styles.TitleLogo} />
        <CustomFastText style={styles.SubLogoText}>{'India\'s Biggest Poker Platform'}</CustomFastText>
      </Reanimated.View>
    </CustomTouchableOpacity>
  ), [imageLogoStyle, imageStyle, trueCallerLoading])

  const TrueCallerLoadingComponent = useMemo(() => (
    <View style={styles.ActivityIndicator}>
      <ActivityIndicator animating={true} hidesWhenStopped={true} color={colors.palette.white} size={'large'} />
    </View>
  ), [])

  useEffect(() => {
    if (signUpCode) {
      setInviteCode(signUpCode)
      store.AuthStore.setReferralCode(signUpCode)
      trackEventCleverTap(TRACK_EVENTS.INVITE_CODE_APPLIED_DEEPLINK, store.AuthStore, {
        invite_code: signUpCode || ''
      })
    }
  }, [signUpCode, route.params, store.AuthStore])

  useEffect(() => {
    (async (): Promise<void> => {
      const lastMobile = await store.AuthStore.getLastMobile()
      setMobile(lastMobile || '')
    })()

    return (): void => {
      listeners.keyboardShowListener?.remove()
      listeners.keyboardHideListener?.remove()
    }
  }, [setMobile, listeners, store.AuthStore])

  return (
    <View style={styles.BackgroundImageContainer}>
      <Container style={styles.KeyboardContainer} behavior={'padding'} keyboardVerticalOffset={-(StatusBar?.currentHeight || 0)}>
        <ScreenHeader containerStyle={styles.ScreenHeader} centerComponent={<></>} />
        <View style={styles.Container}>
          {ImageComponent}
          {trueCallerLoading
            ? (
              TrueCallerLoadingComponent
            )
            : (
              <CustomTouchableOpacity style={styles.LoginContainer} onPress={() => Keyboard.dismiss()} activeOpacity={1}>
                {InviteComponent}
                {PhoneComponent}
                {HelperComponent}
                {SubmitComponent}
                <TruecallerAuth onSubmit={handleTrueCallerLogin} />
                {TermsComponent}
                {FooterComponent}
              </CustomTouchableOpacity>
            )}
        </View>
      </Container>
    </View>
  )
})
