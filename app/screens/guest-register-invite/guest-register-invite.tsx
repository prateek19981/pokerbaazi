import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { BetterInput, CardView, ScreenHeader, StatusBar } from '../../components'
import { Button } from 'react-native-elements'

import { styles } from './guest-register-invite.styles'

import WalletIcon from './assets/wallet-icon.svg'
import { countryCode, Device, validate } from '@utils'
import { useRegisterHook } from '../guest-register/guest-register-hook'
import { SafeAreaView } from 'react-native-safe-area-context'

export interface GuestRegisterInviteProps {
  route?: any
}

const BUTTON_ACTIVE_OPACITY = 0.6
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
  email: {
    presence: true,
    email: {
      message: "Invalid email"
    }
  },
  inviteCode: {
    presence: true,
    length: {
      minimum: INVITE_CODE_LENGTH.min,
      maximum: INVITE_CODE_LENGTH.max,
      message: '^Invalid invite code',
    },
  },
}

export const GuestRegisterInvite: React.FunctionComponent<GuestRegisterInviteProps> = ({ route }) => {
  const navigation = useNavigation()

  const [inviteCode, setInviteCode] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState(null)
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [errorMsgForInviteCode, setErrorMsgForInviteCode] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [errorMsgForUsername, setErrorMsgForUsername] = useState('')
  const { isLoading, submitDetails, validationErrors } = useRegisterHook()
  const { signUpCode = '' } = route.params || {}

  useEffect(() => {
    (async () => {
      setInviteCode(signUpCode || '')
    })()
  }, [])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(registrationConstraints, { mobile, email, username, inviteCode })
    if (error && (error.mobile || error.username || error.inviteCode)) {
      error.inviteCode && setErrorMsgForInviteCode(error.inviteCode[0])
      error.mobile && setErrorMsgForMobile(error.mobile[0])
      error.username && setErrorMsgForUsername(error.username[0])
      error.email && setErrorMsgForEmail(error.email[0])
    } else {
      // Form is validated, proceed next
      submitDetails(mobile, email, username.toLowerCase(), inviteCode)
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

  const handleEmailTextChange = (text) => {
    setEmail(text)
    setErrorMsgForEmail('')
  }

  const handleUsernameChanges = text => {
    if (text.match(/^[a-zA-Z0-9]*$/)) {
      setUsername(text)
      setErrorMsgForUsername('')
    }
  }

  const handleTNCBtn = () => {
    navigation.navigate('BrowserView', {
      headerTitle: 'Terms & Conditions',
      uri: 'https://www.pokerbaazi.com/terms-and-conditions',
      title: 'Terms and Conditions',
    })
  }

  const handleContactUsBtn = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Invite'} />
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        // keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.ContentContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <View style={styles.RegistrationBonusContainer}>
            <WalletIcon />
            <View style={styles.RegistrationBonusTextContainer}>
              <Text style={styles.RegistrationBonusTextOne}>₹100 just a step away</Text>
              <Text style={styles.RegistrationBonusTextTwo}>
                Claim your bonus on registration
              </Text>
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
            {/* <View style={styles.Input}> */}
            {/*  <BetterInput */}
            {/*    placeholder={'Email'} */}
            {/*    keyboardType={'email-address'} */}
            {/*    value={email} */}
            {/*    returnKeyType={'next'} */}
            {/*    descriptiveText="Sincerely, no spamming" */}
            {/*    isError={errorMsgForEmail || validationErrors['email']} */}
            {/*    errorText={errorMsgForEmail || validationErrors['email']} */}
            {/*    onChangeText={handleEmailTextChange} */}
            {/*    onSubmitEditing={() => { */}
            {/*    }} */}
            {/*  /> */}
            {/* </View> */}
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
                titleStyle={styles.RegisterButtonText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
            <TouchableOpacity
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={styles.TNCBtnContainer}
              onPress={handleTNCBtn}
            >
              <Text style={styles.TermsTextOne}>
                By registering, I agree to PokerBaazi's{' '}
                <Text style={styles.TermsTextTwo}>T&Cs</Text>
              </Text>
            </TouchableOpacity>
          </CardView>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.ContactTextContainer}
            onPress={handleContactUsBtn}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.LoginContainer}>
            <TouchableOpacity
              hitSlop={styles.HitSlop}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              onPress={() => navigation.navigate('GuestLoginCredentials')}
            >
              <Text style={styles.LoginTextOne}>Already a user?</Text>
              <Text style={styles.LoginTextTwo}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
