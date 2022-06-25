import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Animated, Keyboard, KeyboardAvoidingView, StatusBar, Text, TextInput, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { AnimatedFastImage, CustomImage, CustomImageBackground, CustomTouchableOpacity, TruecallerAuth } from '@components'
import {
  addLoginEvent,
  countryCode,
  Device,
  getSignInParams,
  images,
  initBranch,
  TRACK_EVENTS,
  trackCustomEvent,
  trackEventCleverTap,
  validate,
} from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'

import { useLoginMobile } from './guest-login-mobile-number-hook'

import { IMAGE_HEIGHT, IMAGE_HEIGHT_SMALL, styles } from './guest-login-mobile-number.new.styles'

interface Props {
  navigation: any,
  route: any
}

const MAX_LENGTH = 10
const keyboardHeight = new Animated.Value(0)
const imageHeight = new Animated.Value(IMAGE_HEIGHT)
const imageOpacity = new Animated.Value(1)
const imageLogoOpacity = new Animated.Value(0)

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
  const { addListenForOTP } = store.OtpStore
  const { isLoading, submitLoginDetails } = useLoginMobile()
  const [mobile, setMobile] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [truecallerLoading, setTruecallerLoading] = useState(false)
  const [inviteCode, setInviteCode] = useState('')
  const [truecallerErrorStatus, setTruecallerErrorStatus] = useState(false)

  const { signUpCode = '' } = route?.params || {}
  const stores = useStores()
  const branchUnsubscribe = useRef(null)

  useEffect(() => {
    if (signUpCode) {
      setInviteCode(signUpCode)
      store.AuthStore.setReferralCode(signUpCode)
      trackCustomEvent(TRACK_EVENTS.INVITE_CODE_APPLIED_DEEPLINK, stores.AuthStore, {
        invite_code: signUpCode || ''
      })
      trackEventCleverTap(TRACK_EVENTS.INVITE_CODE_APPLIED_DEEPLINK, stores.AuthStore, {
        invite_code: signUpCode || ''
      })
    }
  }, [signUpCode])

  useEffect(() => {
    StatusBar.setBarStyle('light-content', true)

    const keyboardWillShowListener = (event) => {
      Animated.parallel([
        Animated.timing(keyboardHeight, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: event.endCoordinates.height
        }),
        Animated.timing(imageHeight, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: IMAGE_HEIGHT_SMALL
        }),
        Animated.timing(imageOpacity, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: 0,
        }),
        Animated.timing(imageLogoOpacity, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: 1,
        }),
      ]).start()
    }

    const keyboardWillHideListener = (event) => {
      Animated.parallel([
        Animated.timing(keyboardHeight, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: 0,
        }),
        Animated.timing(imageHeight, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: IMAGE_HEIGHT,
        }),
        Animated.timing(imageOpacity, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: 1,
        }),
        Animated.timing(imageLogoOpacity, {
          useNativeDriver: false,
          duration: event.duration,
          toValue: 0,
        }),
      ]).start()
    }
    if (Device.isIOS) {
      Keyboard.addListener('keyboardWillShow', keyboardWillShowListener)
      Keyboard.addListener('keyboardWillHide', keyboardWillHideListener)
    } else {
      Keyboard.addListener('keyboardDidShow', keyboardWillShowListener)
      Keyboard.addListener('keyboardDidHide', keyboardWillHideListener)
    }
    return () => {
      if (Device.isIOS) {
        Keyboard.removeListener('keyboardWillShow', keyboardWillShowListener)
        Keyboard.removeListener('keyboardWillHide', keyboardWillHideListener)
      } else {
        Keyboard.removeListener('keyboardDidShow', keyboardWillShowListener)
        Keyboard.removeListener('keyboardDidHide', keyboardWillHideListener)
      }
    }
  }, [])

  useEffect(() => {
    (async () => {
      branchUnsubscribe.current = await initBranch(navigation, false)
    })()
    return branchUnsubscribe.current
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
      trackCustomEvent(TRACK_EVENTS.ENTER_PHONE_NUMBER, store.AuthStore)
      addListenForOTP()
      submitLoginDetails(mobile)
      trackCustomEvent(TRACK_EVENTS.LOGIN_MOBILE_ENTERED, store.AuthStore,
        {
          clicked_item_text: 'NEXT',
          clicked_item_section: screenId,
        }
      )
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
    trackCustomEvent(TRACK_EVENTS.TRUECALLER_ACCEPTED, store.AuthStore)
    userData.extras = await getSignInParams()
    const apiResp = await stores.AuthStore.signInTrueCaller(userData)
    if (apiResp && !apiResp?.error) {
      const isLoginSuccess = await stores.AuthStore.login()
      if (isLoginSuccess) {
        trackEventCleverTap(TRACK_EVENTS.TRUECALLER_LOGIN_SUCCESSFUL, store.AuthStore)
        addLoginEvent('signUpInMethods.signInTrueCaller').then(() => {})
      }
    }
    else {
      setTruecallerErrorStatus(true)
    }
    setTruecallerLoading(false)
  }

  const cancelInviteCode = () => {
    setInviteCode('')
    store.AuthStore.setReferralCode('')
  }

  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={images['image_welcome_background']}>
      <KeyboardAvoidingView style={styles.KeyboardContainer} behavior={Device.isIOS ? 'padding' : 'padding'}>
      <View style={styles.Container}>
        <CustomTouchableOpacity style={styles.BgImageContainer} activeOpacity={1} onPress={() => Keyboard.dismiss()}>
          <AnimatedFastImage resizeMode={'contain'} source={images['signup_brand_logo']} style={[styles.TitleImage, { height: imageHeight, opacity: imageOpacity }]} />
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
                      {
                        inviteCode
                          ? <View style={styles.InviteCodeContainer}>
                            <Text style={styles.InviteCodeText}>
                              {inviteCode.slice(0, 5)}...
                            </Text>
                            <CustomTouchableOpacity onPress={cancelInviteCode} hitSlop={{ top: 5, left: 10, right: 10, bottom: 10 }}>
                              <CustomImage source={images['cancel_blue']} style={styles.CancelIcon} />
                            </CustomTouchableOpacity>
                          </View> : null
                      }
                    </View>
                      <CustomTouchableOpacity
                        style={styles.StartButtonContainer}
                        onPress={onSubmit}
                        disabled={isLoading}
                      >
                        <CustomImage source = {images['secure_check']} style={styles.SubmitIcon} />
                        <Text style={styles.NextText}>{translate("auth.startPlayingSecurely")}</Text>
                      </CustomTouchableOpacity>

                    <TruecallerAuth
                      onSubmit={handleTrueCallerLogin}
                      initiatedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_INITIATED_BY_USER, store.AuthStore)}
                      detectedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_DETECTED, store.AuthStore)}
                      deniedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_DENIED, store.AuthStore)}
                      errorStatus={truecallerErrorStatus}
                    />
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
