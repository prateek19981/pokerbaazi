import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useNavigation } from '@react-navigation/native'

import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'
import { styles } from './guest-register.styles'
import { BetterInput, CardView, ScreenHeader } from '../../components'
import { Device } from '@utils'

export interface GuestRegisterProps {
}

const buttonActiveOpacity = 0.6
const maxLengthMobNumber = 10

export const GuestRegister: React.FunctionComponent<GuestRegisterProps> = () => {
  const navigation = useNavigation()
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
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

  const handlePasswordChanges = (text) => {
    setPassword(text)
    setErrorMsgForPassword('')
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
      <ScreenHeader title={'Register'}/>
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
            <View style={styles.LoginButtonContainer}>
              <CardView
                style={[styles.GoogleCardViewContainer, styles.CardPosition]}
              >
                <TouchableOpacity
                  style={styles.GoogleButtonContainer}
                  onPress={() => {
                  }}
                >
                  <Facebook width={16}/>
                  <Text style={styles.FacebookText}>Facebook</Text>
                </TouchableOpacity>
              </CardView>
              <CardView
                style={styles.GoogleCardViewContainer}
              >
                <TouchableOpacity
                  style={styles.GoogleButtonContainer}
                  onPress={() => {
                  }}
                >
                  <Google width={16}/>
                  <Text style={styles.GoogleText}>Google</Text>
                </TouchableOpacity>
              </CardView>
            </View>
            <Text style={styles.OptionDivider}>or</Text>
            <BetterInput
              placeholder={'Mobile No.'}
              keyboardType={'number-pad'}
              leftIcon="+91"
              maxLength={maxLengthMobNumber}
              returnKeyType={'done'}
              descriptiveText="You’ll receive an OTP for verification"
              isError={errorMsgForMobile}
              errorText={errorMsgForMobile}
              value={mobile}
              onChangeText={handleMobileTextChange}
            />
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
            <BetterInput
              placeholder={'Password'}
              value={password}
              returnKeyType={'done'}
              secureTextEntry={true}
              descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
              isError={errorMsgForPassword}
              errorText={errorMsgForPassword}
              onChangeText={handlePasswordChanges}
              onSubmitEditing={() => {
              }}
            />
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.RegistrationButton}
              onPress={() => navigation.navigate('GuestOneTimePassword', { username: '', password: '' })}
            >
              <Text style={styles.RegisterButtonText}>REGISTER</Text>
            </TouchableOpacity>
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
              onPress={() => navigation.navigate('GuestLoginUsername')}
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
