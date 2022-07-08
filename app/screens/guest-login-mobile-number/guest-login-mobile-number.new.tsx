import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, Animated, Keyboard, KeyboardAvoidingView, StatusBar, Text, TextInput, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { AnimatedFastImage, CustomImage, CustomImageBackground, CustomTouchableOpacity, TruecallerAuth } from '@components'
import { addLoginEvent, addRegisterEvent, countryCode, Device, images, initBranch, SignInMethods, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, validate } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'

import { useLoginMobile } from './guest-login-mobile-number-hook'

import { styles } from './guest-login-mobile-number.new.styles'

interface Props {
  navigation: any,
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

export const GuestLoginMobileNumberNew: React.FunctionComponent<Props> = observer((props) => {
  const { navigation, route } = props

  const store = useStores()

  const { isLoading, submitLoginDetails } = useLoginMobile()
  const [mobile, setMobile] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [truecallerLoading, setTruecallerLoading] = useState(false)
  const [inviteCode, setInviteCode] = useState('')
  const [truecallerErrorStatus, setTruecallerErrorStatus] = useState(false)

  const { signUpCode = '' } = route?.params || {}

  const imageOpacity = useRef(new Animated.Value(1)).current
  const imageLogoOpacity = useRef(new Animated.Value(0)).current

  const listeners = useRef({
    branchUnsubscribe: null,
    keyboardShowListener: null,
    keyboardHideListener: null,
  }).current

  useEffect(() => {
    if (signUpCode) {
      setInviteCode(signUpCode)
      store.AuthStore.setReferralCode(signUpCode)
      trackCustomEventFirebase(TRACK_EVENTS.INVITE_CODE_APPLIED_DEEPLINK, store.AuthStore, {
        invite_code: signUpCode || ''
      })
      trackEventCleverTap(TRACK_EVENTS.INVITE_CODE_APPLIED_DEEPLINK, store.AuthStore, {
        invite_code: signUpCode || ''
      })
    }
  }, [signUpCode, route?.params])

  useEffect(() => {
    (async () => {

      listeners.branchUnsubscribe = await initBranch(navigation, store)

      StatusBar.setBarStyle('light-content', true)

      const animateViews = (keyboardOpening, event) => {
        Animated.parallel([
          Animated.timing(imageOpacity, {
            useNativeDriver: false,
            duration: event.duration,
            toValue: keyboardOpening ? 0 : 1,
          }),
          Animated.timing(imageLogoOpacity, {
            useNativeDriver: false,
            duration: event.duration,
            toValue: keyboardOpening ? 1 : 0,
          }),
        ]).start()
      }

      if (Device.isIOS) {
        listeners.keyboardShowListener = Keyboard.addListener('keyboardWillShow', (event) => animateViews(true, event))
        listeners.keyboardHideListener = Keyboard.addListener('keyboardWillHide', (event) => animateViews(false, event))
      } else {
        listeners.keyboardShowListener = Keyboard.addListener('keyboardDidShow', (event) => animateViews(true, event))
        listeners.keyboardHideListener = Keyboard.addListener('keyboardDidHide', (event) => animateViews(false, event))
      }
    })()

    return () => {
      listeners.branchUnsubscribe?.()
      listeners.keyboardShowListener?.remove()
      listeners.keyboardHideListener?.remove()
    }
  }, [])

  useEffect(() => {
    (async () => {
      const mobile = await store.AuthStore.getLastMobile()
      setMobile(mobile || '')
    })()
  }, [store.AuthStore])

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
      store.OtpStore.addListenForOTP()
      submitLoginDetails(mobile)
    }
  }

  const onPressTermsAndConditions = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: Device.isSchool ? config.TERMS_OF_USE_SCHOOL : config.TERMS_OF_USE,
      title: translate("auth.termsAndCondition"),
    })
  }).current

  const goToContactUs = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: Device.isFull ? config.SUPPORT : config.SUPPORT_FREE,
      title: translate("auth.contactUs"),
    })
  }).current

  const handleTextChange = useRef((text) => {
    setErrorMsgForMobile('')
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
  }).current

  const handleTrueCallerLogin = async(userData) => {
    setTruecallerLoading(true)
    trackCustomEventFirebase(TRACK_EVENTS.TRUECALLER_ACCEPTED, store.AuthStore)

    const result = await store.AuthStore.signInTrueCaller(userData)

    if (result?.success) {
      if (result?.authType === 'login') {
        addLoginEvent(SignInMethods.SignInTrueCaller)
      } else {
        store.AppStateStore.setShowHowToPlayPokerModal(true)
        store.AppStateStore.setAppSessionCount(0)
        addRegisterEvent(SignInMethods.SignInTrueCaller)
      }
    }
    else {
      setTruecallerErrorStatus(true)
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

  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={images['image_welcome_background']}>
      <KeyboardAvoidingView style={styles.KeyboardContainer} behavior={Device.isIOS ? 'padding' : 'padding'}>
        <View style={styles.Container}>
          <CustomTouchableOpacity style={styles.BgImageContainer} activeOpacity={1} onPress={() => Keyboard.dismiss()}>
            <AnimatedFastImage resizeMode={'contain'} source={images['signup_brand_logo']} style={[styles.TitleImage, { opacity: imageOpacity }]} />
            <AnimatedFastImage resizeMode={'contain'} source={images['logo_with_title']} style={[styles.TitleLogo, { opacity: imageLogoOpacity }]} />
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
                        <Text style={styles.CountryCode}>{countryCode}</Text>
                      </View>
                      <TextInput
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
                      <Text style={styles.DescriptiveText}>{translate('auth.youWillReceiveOtp')}</Text>
                      {errorMsgForMobile ? <Text style={styles.ErrorText}>{errorMsgForMobile}</Text> : null}
                      { inviteCode
                        ? <CustomTouchableOpacity style={styles.InviteCodeContainer} onPress={cancelInviteCode} hitSlop={styles.InviteCodeHitSlop}>
                            <Text style={styles.InviteCodeText}>{inviteCode}</Text>
                            <CustomImage source={images['cancel_blue']} style={styles.CancelIcon} />
                          </CustomTouchableOpacity>
                        : null
                      }
                    </View>
                    <CustomTouchableOpacity style={styles.StartButtonContainer} onPress={onSubmit} debounceDelay={2000} disabled={isLoading}>
                      {
                        isLoading
                          ? <ActivityIndicator color={colors.palette.white} />
                          : <>
                              <CustomImage source = {images['secure_check']} style={styles.SubmitIcon} />
                              <Text style={styles.NextText}>{translate("auth.startPlayingSecurely")}</Text>
                            </>
                      }
                    </CustomTouchableOpacity>

                    <TruecallerAuth onSubmit={handleTrueCallerLogin} errorStatus={truecallerErrorStatus} />

                    <CustomTouchableOpacity style={styles.FooterContainer} hitSlop={styles.RegisterBtnHitSlop} onPress={onPressTermsAndConditions}>
                      <Text style={styles.NotMemberText}>By registering, I agree to PokerBaazi’s</Text>
                      <Text style={styles.RegisterText}> T&Cs</Text>
                    </CustomTouchableOpacity>

                </View>
                <View style={styles.BottomActionContainer}>
                  <CustomTouchableOpacity style={styles.LeftActionContainer} onPress={goToContactUs}>
                    <Text style={[styles.ContactTextOne, styles.LeftAlign]}>{translate('auth.needHelp')}</Text>
                    <Text style={[styles.ContactTextTwo, styles.LeftAlign]}>{translate("auth.contactUs")}</Text>
                  </CustomTouchableOpacity>
                  <CustomTouchableOpacity style={styles.RightActionContainer} onPress={() => navigation.navigate('GuestLoginCredentials')}>
                    <Text style={[styles.ContactTextOne, styles.RightAlign]}>{translate("auth.loginUsing")}</Text>
                    <Text style={[styles.ContactTextTwo, styles.RightAlign]}>{translate("auth.password")}</Text>
                  </CustomTouchableOpacity>
                </View>
              </View>
          }

        </View>
      </KeyboardAvoidingView>
    </CustomImageBackground>
  )
})
