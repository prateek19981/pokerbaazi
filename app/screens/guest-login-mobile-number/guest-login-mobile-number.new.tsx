import React, { useEffect, useRef, useState } from 'react'
import {
  View,
  Text,
  Keyboard,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
} from 'react-native'

import {
  Button,
  CustomImage,
  CustomImageBackground,
  CustomSafeAreaView,
  CustomTouchableOpacity, LoadProgress,
} from '@components'

import { styles } from './guest-login-mobile-number.new.styles'
import {
  addLoginEvent,
  countryCode,
  Device,
  getSignInParams,
  images,
  TRACK_EVENTS,
  trackCustomEvent,
  validate,
  initBranch,
  trackEventCleverTap,
} from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { useLoginMobile } from './guest-login-mobile-number-hook'
import { observer } from 'mobx-react-lite'
import LinearGradient from 'react-native-linear-gradient'
import { config } from '@config'
import { translate } from '@translate'
import { TruecallerAuth } from '../../components/truecaller-auth/truecaller-auth'
import { TruecallerAuthService } from '../../services/truecaller-auth'
import { TruecallerAuthIOS } from '../../components/truecaller-auth/truecaller-auth-ios'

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
    (async () => {
      branchUnsubscribe.current = await initBranch(navigation, false)
      if(Platform.OS === 'android') {
        const isUsable = await TruecallerAuthService.isSDKUsable()
        if(isUsable) {
          setIsTrueCallerUsable(true)
        }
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
    if(Platform.OS === 'android') {
      if(isTruecallerUsable) {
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
            }}
            deniedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_DENIED, store.AuthStore)}
            isTruecallerUsable={isTruecallerUsable}
            errorStatus={truecallerErrorStatus}
          />
        )
      }
      return null
    }
    return(
      <TruecallerAuthIOS
        onSubmit={handleTrueCallerLogin}
        initiatedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_INITIATED_BY_USER, store.AuthStore)}
        detectedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_DETECTED, store.AuthStore)}
        deniedEvent={() => trackCustomEvent(TRACK_EVENTS.TRUECALLER_DENIED, store.AuthStore)}
        errorStatus={truecallerErrorStatus}
      />
    )
  }


  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={images['image_welcome_background_new']}>
      <CustomSafeAreaView
        accessibilityLabel={screenId}
        testID={screenId}
        style={styles.Container}
        edges={Device.isIOS ? ['bottom'] : []}
      >
        <View style={styles.BgImageContainer}>
          <CustomImage source={images['login_bg_avatar']} resizeMode={'contain'} style={styles.BgImage} />
        </View>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} >
          {
            truecallerLoading
              ? <LoadProgress visible={true} />
              : <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
                <View style={styles.LoginContainer}>
                  <CustomImage resizeMode={'contain'} source={images['logo_with_title']} style={styles.TitleLogo} />
                  <View style={styles.InputContainer}>
                    <Text style={styles.CountryCode}>{countryCode}</Text>
                    <TextInput
                      placeholder={'Enter Mobile number'}
                      keyboardType={'number-pad'}
                      onChangeText={handleTextChange}
                      style={styles.NumberInput}
                      maxLength={MAX_LENGTH}
                      autoFocus={false}
                      value={mobile}
                    />
                  </View>
                  <View style={styles.ReceiveOTPContainer}>
                    <Text style={styles.DescriptiveText}>
                      You’ll receive an OTP
                    </Text>
                    {
                      inviteCode ?
                      <View style={styles.InviteCodeContainer}>
                        <Text style={[styles.DescriptiveText, {fontSize: 10}]}>
                          {inviteCode.slice(0,5)}...
                        </Text>
                        <CustomTouchableOpacity onPress={cancelInviteCode} hitSlop={{top: 5, left: 10, right: 10, bottom: 10}}>
                          <CustomImage source={images['cancel_blue']} style={styles.CancelIcon} />
                        </CustomTouchableOpacity>
                      </View> : null
                    }
                  </View>
                  <View style={styles.LoginButtonWrapperContainer}>
                    <Button
                      title="Start Playing Securely"
                      type="solid"
                      raised={true}
                      disabled={!mobile || mobile.length !== 10 || isLoading}
                      buttonStyle={styles.NextButtonContainer}
                      disabledStyle={styles.NextButtonContainerDisabled}
                      titleStyle={styles.NextText}
                      onPress={onSubmit}
                      loading={isLoading}
                      ViewComponent={LinearGradient}
                      linearGradientProps={{
                        colors: [colors.palette.green2FC, colors.palette.green44A],
                        start: { x: 0.5, y: 0 },
                        end: { x: 0.5, y: 1 },
                      }}
                      disabledTitleStyle={styles.DisabledTitleStyle}
                      icon={ <CustomImage source = { images['secure_check']} style={styles.SubmitIcon} /> }
                    />
                  </View>
                  {
                    isTruecallerUsable && Platform.OS === 'android'
                      ? <View style={styles.DividerContainer}>
                        <View style={styles.DividerLine} />
                        <View style={styles.OrTextContainer}>
                          <Text style={styles.DividerText}>
                            OR
                          </Text>
                        </View>
                        <View style={styles.DividerLine} />
                      </View> : null
                  }
                  { isTruecallerVisible && route?.name === 'GuestLoginMobileNumber' ? renderTruecallerComp() : null }
                  <CustomTouchableOpacity style={styles.LoginWithPhoneNumber} onPress={() => navigation.navigate('GuestLoginCredentials')}>
                    <Text style={styles.LoginText}>Log in with username & password</Text>
                  </CustomTouchableOpacity>
                  <View style={styles.FooterContainer}>
                    <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={onPressTermsAndConditions}>
                      <Text style={styles.NotMemberText}>By registering, I agree to PokerBaazi’s <Text style={styles.RegisterText}>T&Cs</Text></Text>
                    </CustomTouchableOpacity>
                  </View>
                </View>
              </ScrollView>
          }
        </KeyboardAvoidingView>
        <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={goToContactUs}>
          <Text style={styles.ContactTextOne}>Need Help?</Text>
          <Text style={styles.ContactTextTwo}>Contact Us</Text>
        </CustomTouchableOpacity>
      </CustomSafeAreaView>
    </CustomImageBackground>
  )
})
