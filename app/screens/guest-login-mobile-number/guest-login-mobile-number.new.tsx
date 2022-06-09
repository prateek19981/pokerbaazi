import React, { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native'

import {
  AnimatedFastImage,
  CustomImage,
  CustomImageBackground,
  CustomTouchableOpacity,
  TruecallerAuth,
  TruecallerAuthIOS,
} from '@components'

import { IMAGE_HEIGHT, IMAGE_HEIGHT_SMALL, styles } from './guest-login-mobile-number.new.styles'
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
import { useLoginMobile } from './guest-login-mobile-number-hook'
import { observer } from 'mobx-react-lite'
import { config } from '@config'
import { translate } from '@translate'
import { TruecallerAuthService } from '@services'

interface Props {
  navigation: any,
  route: any
}

const signInConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: 10,
      maximum: 10,
      message: '^Invalid mobile number',
    },
  },
}

const MAX_LENGTH = 10
const keyboardHeight = new Animated.Value(0)
const imageHeight = new Animated.Value(IMAGE_HEIGHT)
const imageOpacity = new Animated.Value(1)
const imageLogoOpacity = new Animated.Value(0)

export const GuestLoginMobileNumberNew: React.FunctionComponent<Props> = observer((Props) => {
  const { navigation, route } = Props

  const screenId = 'GuestLoginMobileNumberNew'
  const store = useStores()
  const authDetails = store.AuthStore
  const { addListenForOTP } = store.OtpStore
  const { isLoading, submitLoginDetails } = useLoginMobile()
  const [mobile, setMobile] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [truecallerLoading, setTruecallerLoading] = useState(false)
  const [isTruecallerUsable, setIsTrueCallerUsable] = useState(false)
  const [inviteCode, setInviteCode] = useState('')
  const [truecallerErrorStatus, setTruecallerErrorStatus] = useState(false)
  const [isTruecallerVisible, setIsTrueCallerVisible] = useState(false)

  const { signUpCode = '' } = route?.params || {}
  const stores = useStores()
  const branchUnsubscribe = useRef(null)

  useEffect(() => {
    if (signUpCode) {
      setInviteCode(signUpCode)
      authDetails.setReferralCode(signUpCode)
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
      if (Device.isAndroid && await TruecallerAuthService.isSDKUsable()) {
        setIsTrueCallerUsable(true)
      }
    })()
    return branchUnsubscribe.current
  }, [])

  useEffect(() => {
    (async () => {
      const mobile = await authDetails.getLastMobile()
      setMobile(mobile || '')
    })()
  }, [authDetails])

  useEffect(() => {
    setIsTrueCallerVisible(true)
  }, [])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(signInConstraints, { mobile })
    if (error?.mobile) {
      setErrorMsgForMobile(error.mobile[0])
    } else {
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

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: Device.isFull ? config.SUPPORT : config.SUPPORT_FREE,
      title: 'Contact Us',
    })
  }

  const handleTextChange = (text) => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleTrueCallerLogin = async(userData) => {
    setTruecallerLoading(true)
    trackCustomEvent(TRACK_EVENTS.TRUECALLER_ACCEPTED, store.AuthStore)
    const extras = await getSignInParams()
    userData['extras'] = extras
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
    authDetails.setReferralCode('')
  }

  const renderTruecallerComp = () => {
    if (Device.isAndroid && isTruecallerUsable) {
      return (
        <TruecallerAuth
          onSubmit={handleTrueCallerLogin}
          initiatedEvent={() => {
            trackCustomEvent(TRACK_EVENTS.TRUECALLER_INITIATED_BY_USER, store.AuthStore)
            trackEventCleverTap(TRACK_EVENTS.TRUECALLER_INITIATED_BY_USER, store.AuthStore)
          }}
          detectedEvent={() => {
            trackCustomEvent(TRACK_EVENTS.TRUECALLER_DETECTED, store.AuthStore)
            trackEventCleverTap(TRACK_EVENTS.TRUECALLER_DETECTED, store.AuthStore)
          }}deniedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_DENIED, store.AuthStore)}
          isTruecallerUsable={isTruecallerUsable}
          errorStatus={truecallerErrorStatus}
        />
      )
    } else if (Device.isIOS) {
      return (
        <TruecallerAuthIOS
          onSubmit={handleTrueCallerLogin}
          initiatedEvent={() => {
            trackCustomEvent(TRACK_EVENTS.TRUECALLER_INITIATED_BY_USER, store.AuthStore)
            trackEventCleverTap(TRACK_EVENTS.TRUECALLER_INITIATED_BY_USER, store.AuthStore)
          }}
          detectedEvent={() => {
            trackCustomEvent(TRACK_EVENTS.TRUECALLER_DETECTED, store.AuthStore)
            trackEventCleverTap(TRACK_EVENTS.TRUECALLER_DETECTED, store.AuthStore)
          }}
          deniedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_DENIED, store.AuthStore)}
          errorStatus={truecallerErrorStatus}
        />
      )
    }
    return null
  }

  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={images['image_welcome_background']}>
      <ScrollView keyboardShouldPersistTaps='handled' scrollEnabled={false} contentContainerStyle={styles.Container}>
        <Animated.View style={[styles.BgImageContainer, { paddingBottom: keyboardHeight }]}>
          <AnimatedFastImage resizeMode={'contain'} source={images['welcome_carousel_banner_3']} style={[styles.TitleImage, { height: imageHeight, opacity: imageOpacity }]} />
          <AnimatedFastImage resizeMode={'contain'} source={images['logo_with_title']} style={[styles.TitleLogo, { opacity: imageLogoOpacity }]} />
        </Animated.View>
        <KeyboardAvoidingView behavior={Device.isIOS ? 'position' : 'position'} >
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
                      <TextInput
                        style={[styles.CountryCode, styles.InputCommonText]}
                        value={countryCode}
                      />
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
                      <Text style={styles.DescriptiveText}>You’ll receive an OTP</Text>
                      {
                        inviteCode
                          ? <View style={styles.InviteCodeContainer}>
                            <Text style={[styles.DescriptiveText, { fontSize: 10 }]}>
                              {inviteCode.slice(0, 5)}...
                            </Text>
                            <CustomTouchableOpacity onPress={cancelInviteCode} hitSlop={{ top: 5, left: 10, right: 10, bottom: 10 }}>
                              <CustomImage source={images['cancel_blue']} style={styles.CancelIcon} />
                            </CustomTouchableOpacity>
                          </View> : null
                      }
                    </View>
                    <View style={styles.LoginButtonWrapperContainer}>
                      <CustomTouchableOpacity
                        style={styles.StartButtonContainer}
                        onPress={onSubmit}
                        disabled={!mobile || mobile.length !== 10 || isLoading}
                      >
                        <CustomImage source = { images['secure_check']} style={styles.SubmitIcon} />
                        <Text style={styles.NextText}>Start Playing Securely</Text>
                      </CustomTouchableOpacity>
                    </View>
                    { isTruecallerVisible && route?.name === 'GuestLoginMobileNumber' ? renderTruecallerComp() : null }
                    <CustomTouchableOpacity style={styles.FooterContainer} hitSlop={styles.RegisterBtnHitSlop} onPress={onPressTermsAndConditions}>
                      <Text style={styles.NotMemberText}>By registering, I agree to PokerBaazi’s <Text style={styles.RegisterText}> T&Cs</Text></Text>
                    </CustomTouchableOpacity>

                  </View>
                  <View style={styles.BottomActionContainer}>
                    <CustomTouchableOpacity style={styles.LeftActionContainer} onPress={goToContactUs}>
                      <Text style={[styles.ContactTextOne, styles.LeftAlign]}>Need Help?</Text>
                      <Text style={[styles.ContactTextTwo, styles.LeftAlign]}>Contact Us</Text>
                    </CustomTouchableOpacity>
                    <CustomTouchableOpacity style={styles.RightActionContainer} onPress={() => navigation.navigate('GuestLoginCredentials')}>
                      <Text style={[styles.ContactTextOne, styles.RightAlign]}>Login Using</Text>
                      <Text style={[styles.ContactTextTwo, styles.RightAlign]}>Password</Text>
                    </CustomTouchableOpacity>
                  </View>
              </View>
          }
        </KeyboardAvoidingView>
      </ScrollView>
  </CustomImageBackground>
  )
})
