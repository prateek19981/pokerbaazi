import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useNavigation } from '@react-navigation/native'
import { styles } from './guest-register.styles'
import { BetterInput, CardView, ScreenHeader, StatusBar } from '../../components'
import { countryCode, Device, validate } from '@utils'
import { GuestRegisterProvider } from '../guest-register-providers/guest-register-provider'
import { useRegisterHook } from './guest-register-hook'
import { Button } from 'react-native-elements'

export interface GuestRegisterProps {
}

const CODE_LENGTH = { min: 8, max: 16 }
const buttonActiveOpacity = 0.6
const maxLengthMobNumber = 10

const registrationConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: maxLengthMobNumber,
      maximum: maxLengthMobNumber,
      message: '^Invalid mobile length',
    },
  },
  username: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid username length',
    },
  },
  email: {
    presence: true,
    email: true,
  },
}

export const GuestRegister: React.FunctionComponent<GuestRegisterProps> = () => {
  const navigation = useNavigation()
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [errorMsgForUsername, setErrorMsgForUsername] = useState('')
  const { isLoading, submitDetails } = useRegisterHook()

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(registrationConstraints, { mobile, email, username })
    if (error && (error.mobile || error.email || error.username)) {
      error.mobile && setErrorMsgForMobile(error.mobile[0])
      error.username && setErrorMsgForUsername(error.username[0])
      error.email && setErrorMsgForEmail(error.email[0])
    } else {
      // Form is validated, proceed next
      submitDetails(mobile, email, username)
    }
  }

  const handleMobileTextChange = (text) => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleEmailTextChanges = (text) => {
    setEmail(text)
    setErrorMsgForEmail('')
  }

  const handleUsernameChanges = (text) => {
    setUsername(text)
    setErrorMsgForUsername('')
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
        <ScrollView
          contentContainerStyle={styles.ContentContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <CardView
            style={styles.Form}
          >
            {(!Device.isRelease || !Device.isIOS) &&
              <View>
                <GuestRegisterProvider />
                <Text style={styles.OptionDivider}>or</Text>
              </View>
            }
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Mobile No.'}
                keyboardType={'number-pad'}
                leftIcon={countryCode}
                maxLength={maxLengthMobNumber}
                returnKeyType={'done'}
                descriptiveText="You’ll receive an OTP for verification"
                isError={errorMsgForMobile}
                errorText={errorMsgForMobile}
                value={mobile}
                onChangeText={handleMobileTextChange}
              />
            </View>
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Email'}
                keyboardType={'email-address'}
                value={email}
                returnKeyType={'next'}
                descriptiveText="No spam, we promise!"
                isError={errorMsgForEmail}
                errorText={errorMsgForEmail}
                onChangeText={handleEmailTextChanges}
              />
            </View>
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Username'}
                value={username}
                returnKeyType={'done'}
                descriptiveText="Cannot be changed later. Choose wisely!"
                isError={errorMsgForUsername}
                errorText={errorMsgForUsername}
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
                disabled={!mobile || !email || !username || isLoading}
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
                By registering, I agree to PokerBaazi's{' '}
                <Text style={styles.TermsTextTwo}>T&Cs</Text>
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
              onPress={() => navigation.navigate('GuestLoginMobileNumber')}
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
