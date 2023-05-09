import React, { useEffect, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import {
  BetterInput,
  Button,
  CardView,
  CustomKeyboardAvoidingView,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  ScreenHeader,
} from '@components'
import { countryCode, Device, TRACK_EVENTS, trackCustomEventFirebase, validate } from '@utils'
import { config } from '@config'
import { useTheme } from '@theme'
import { useStores } from '@models'

import WalletIcon from './assets/wallet-icon.svg'
import { useRegisterHook } from './guest-register-hook'

import { makeStyles } from './guest-register-invite.styles'
import { translate } from '@translate'

export interface GuestRegisterInviteProps {
  route?: any
}

const CODE_LENGTH = { min: 5, max: 15 }
const INVITE_CODE_LENGTH = { min: 4, max: 20 }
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
  inviteCode: {
    presence: true,
    length: {
      minimum: INVITE_CODE_LENGTH.min,
      maximum: INVITE_CODE_LENGTH.max,
      message: '^Invalid invite code',
    },
    format: {
      pattern: '[a-zA-Z0-9_]*',
      message: '^Invalid invite code',
    }
  },
}
const screenId = 'RegisterInviteScreen'

export const GuestRegisterInvite: React.FunctionComponent<GuestRegisterInviteProps> = ({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()

  const [inviteCode, setInviteCode] = useState('')
  const [mobile, setMobile] = useState('')
  const [username, setUsername] = useState('')
  const [errorMsgForInviteCode, setErrorMsgForInviteCode] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForUsername, setErrorMsgForUsername] = useState('')
  const { isLoading, submitSignUpDetails, validationErrors, isSuccessful } = useRegisterHook()
  const { signUpCode = '' } = route.params || {}
  const store = useStores()

  useEffect(() => {
    (async () => {
      setInviteCode(signUpCode || '')
    })()
  }, [])

  React.useEffect(() => {
    if (isSuccessful === true) {
      trackCustomEventFirebase(TRACK_EVENTS.SIGN_UP_DETAILS_ENTERED, store.AuthStore,
        {
          clicked_item_text: "REGISTER",
          clicked_item_section: "",
          invite_code_used: !!signUpCode || "",
          invite_code: signUpCode
        }
      )
    }
  }, [isSuccessful])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(registrationConstraints, { mobile, username, inviteCode })
    if (error && (error.mobile || error.username || error.inviteCode)) {
      error.inviteCode && setErrorMsgForInviteCode(error.inviteCode[0])
      error.mobile && setErrorMsgForMobile(error.mobile[0])
      error.username && setErrorMsgForUsername(error.username[0])
    } else {
      // Form is validated, proceed next
      submitSignUpDetails(mobile, username.toLowerCase(), inviteCode, screenId)
    }
  }

  const handleInviteCodeChange = (text) => {
    setInviteCode(text)
    setErrorMsgForInviteCode('')
  }

  const handleMobileChange = (text) => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleUsernameChanges = text => {
    if (text.match(/^[a-zA-Z0-9]*$/)) {
      setUsername(text)
      setErrorMsgForUsername('')
    }
  }

  const handleTNCBtn = () => {
    navigation.navigate('GuestBrowserView', {
      headerTitle: 'Terms & Conditions',
      uri: Device.isFull ? config.TERMS_OF_USE : config.TERMS_OF_USE_FREE,
      title: 'Terms and Conditions',
    })
  }

  const handleContactUsBtn = () => {
    navigation.navigate('GuestBrowserView', {
      uri: Device.isFull ? config.SUPPORT_PRE_LOGIN : config.SUPPORT_FREE,
      title: translate("auth.contactUs"),
      showHeader: true,
      avoidKeyboard: Device.isAndroid

    })
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Invite'} />
      <CustomKeyboardAvoidingView style={styles.KeyboardView}>
        <ScrollView
          contentContainerStyle={styles.ContentContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <View style={styles.RegistrationBonusContainer}>
            <WalletIcon />
            <View style={styles.RegistrationBonusTextContainer}>
              <CustomText style={styles.RegistrationBonusTextOne}>Refer and Earn!</CustomText>
            </View>
          </View>
          <CardView
            style={styles.Form}
          >
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Invite Code'}
                value={inviteCode}
                maxLength={INVITE_CODE_LENGTH.max}
                returnKeyType={'next'}
                descriptiveText="Your invite code given to you by your friend."
                isError={errorMsgForInviteCode}
                errorText={errorMsgForInviteCode}
                onChangeText={handleInviteCodeChange}
                onSubmitEditing={() => {
                }}
              />
            </View>
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Mobile No.'}
                leftIcon={countryCode}
                keyboardType={'number-pad'}
                maxLength={PHONE_LENGTH.max}
                returnKeyType={'done'}
                descriptiveText="You’ll receive an OTP for verification"
                isError={errorMsgForMobile || validationErrors['phno']}
                errorText={errorMsgForMobile || validationErrors['phno']}
                value={mobile}
                onChangeText={handleMobileChange}
                onSubmitEditing={() => {
                }}
              />
            </View>
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Username'}
                value={username}
                returnKeyType={'done'}
                descriptiveText="Cannot be changed later. Choose wisely!"
                isError={errorMsgForUsername || validationErrors['username']}
                errorText={errorMsgForUsername || validationErrors['username']}
                onChangeText={handleUsernameChanges}
                onSubmitEditing={() => {
                }}
                maxLength={CODE_LENGTH.max}
              />
            </View>
            <View style={styles.RegistrationButton}>
              <Button
                title="REGISTER"
                type="solid"
                raised={true}
                disabled={!mobile || !username || !inviteCode || isLoading}
                buttonStyle={styles.RegistrationButtonContainer}
                disabledStyle={styles.RegistrationButtonContainerDisabled}
                titleStyle={styles.RegisterButtonText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
            <CustomTouchableOpacity style={styles.TNCBtnContainer} onPress={handleTNCBtn}>
              <CustomText style={styles.TermsTextOne}>
                By registering, I agree to PokerBaazi's{' '}
                <CustomText style={styles.TermsTextTwo}>T&Cs</CustomText>
              </CustomText>
            </CustomTouchableOpacity>
          </CardView>
          <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={handleContactUsBtn}>
            <CustomText style={styles.ContactTextOne}>Need Help?</CustomText>
            <CustomText style={styles.ContactTextTwo}>Contact Us</CustomText>
          </CustomTouchableOpacity>
          <View style={styles.LoginContainer}>
            <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
              <CustomText style={styles.LoginTextOne}>Already a user?</CustomText>
              <CustomText style={styles.LoginTextTwo}>Login</CustomText>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </CustomKeyboardAvoidingView>
    </CustomSafeAreaView>
  )
}
