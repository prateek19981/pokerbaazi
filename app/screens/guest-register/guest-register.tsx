import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useNavigation } from '@react-navigation/native'
import { styles } from './guest-register.styles'
import { BetterInput, CardView, ScreenHeader, StatusBar } from '../../components'
import { countryCode, Device, validate } from '@utils'
import { useRegisterHook } from './guest-register-hook'
import { Button } from 'react-native-elements'
// import { GuestLoginProvider } from '../guest-login-providers/guest-login-provider'

export interface GuestRegisterProps {}

const CODE_LENGTH = { min: 5, max: 15 }
const buttonActiveOpacity = 0.6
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
}

export const GuestRegister: React.FunctionComponent<GuestRegisterProps> = () => {
  const navigation = useNavigation()
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState(null)
  const [username, setUsername] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [errorMsgForUsername, setErrorMsgForUsername] = useState('')
  const { isLoading, submitDetails, validationErrors } = useRegisterHook()

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(registrationConstraints, { mobile, email, username })
    if (error && (error.mobile || error.username)) {
      error.mobile && setErrorMsgForMobile(error.mobile[0])
      error.username && setErrorMsgForUsername(error.username[0])
      error.email && setErrorMsgForEmail(error.email[0])
    } else {
      // Form is validated, proceed next
      submitDetails(mobile, email, username.toLowerCase())
    }
  }

  const handleMobileTextChange = text => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleEmailTextChanges = text => {
    setEmail(text)
    setErrorMsgForEmail('')
  }

  const handleUsernameChanges = text => {
    if (text.match(/^[a-zA-Z0-9]*$/)) {
      setUsername(text)
      setErrorMsgForUsername('')
    }
  }

  const handleContactUsButton = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  const handleTermsAndConditionsButton = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/terms-and-conditions',
      title: 'Terms and Conditions',
    })
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Register'} />
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        // keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            {/* {(!Device.isRelease || !Device.isIOS) && */}
            {/*  <View> */}
            {/*    <GuestLoginProvider /> */}
            {/*    <Text style={styles.OptionDivider}>or</Text> */}
            {/*  </View> */}
            {/* } */}
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Mobile No.'}
                keyboardType={'number-pad'}
                leftIcon={countryCode}
                maxLength={PHONE_LENGTH.max}
                returnKeyType={'done'}
                descriptiveText="You’ll receive an OTP for verification"
                isError={errorMsgForMobile || validationErrors['phno']}
                errorText={errorMsgForMobile || validationErrors['phno']}
                value={mobile}
                onChangeText={handleMobileTextChange}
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
            {/*    onChangeText={handleEmailTextChanges} */}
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
                onSubmitEditing={() => {}}
                maxLength={CODE_LENGTH.max}
              />
            </View>
            <View style={styles.RegistrationButton}>
              <Button
                title="REGISTER"
                type="solid"
                raised={true}
                disabled={!mobile || !username || isLoading}
                buttonStyle={styles.RegistrationButtonContainer}
                titleStyle={styles.RegisterButtonText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.TNCButton}
              onPress={handleTermsAndConditionsButton}
            >
              <Text style={styles.TermsTextOne}>
                By registering, I agree to PokerBaazi's <Text style={styles.TermsTextTwo}>T&Cs</Text>
              </Text>
            </TouchableOpacity>
          </CardView>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.ContactTextContainer}
            onPress={handleContactUsButton}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.LoginContainer}>
            <TouchableOpacity
              hitSlop={styles.HitSlop}
              activeOpacity={buttonActiveOpacity}
              onPress={() => navigation.navigate('GuestRegisterInvite')}
            >
              <Text style={styles.LoginTextOne}>Invited by a friend?</Text>
              <Text style={styles.LoginTextTwo}>Enter Code</Text>
            </TouchableOpacity>
            <TouchableOpacity
              hitSlop={styles.HitSlop}
              activeOpacity={buttonActiveOpacity}
              onPress={() => navigation.navigate('GuestLoginCredentials')}
            >
              <Text style={styles.LoginTextOne}>Already a user?</Text>
              <Text style={[styles.LoginTextTwo, styles.LoginTextPosition]}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
