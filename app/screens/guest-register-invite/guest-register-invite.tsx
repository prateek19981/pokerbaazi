import React, { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { BetterInput, CardView, ScreenHeader } from '../../components'

import { styles } from './guest-register-invite.styles'

import WalletIcon from './assets/wallet-icon.svg'

export interface GuestRegisterInviteProps {
}

const BUTTON_ACTIVE_OPACITY = 0.6
const CODE_LENGTH = { min: 10, max: 10 }
const PHONE_LENGTH = { min: 10, max: 10 }

export const GuestRegisterInvite: React.FunctionComponent<GuestRegisterInviteProps> = () => {
  const navigation = useNavigation()

  const [inviteCode, setInviteCode] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForInviteCode, setErrorMsgForInviteCode] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')

  const handleTextChange = (text) => {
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

  const handlePasswordChange = (text) => {
    setPassword(text)
    setErrorMsgForPassword('')
  }

  const handleTNCBtn = () => {
    navigation.navigate('BrowserView', {
      headerTitle: 'Terms & Conditions',
      uri: 'https://pokerbaazi.com',
    })
  }

  const handleContactUsBtn = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <>
      <ScreenHeader title={'Invite'}/>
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
            <WalletIcon/>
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
            <BetterInput
              placeholder={'Invite Code'}
              value={inviteCode}
              maxLength={CODE_LENGTH.max}
              returnKeyType={'next'}
              descriptiveText="Your invite code given to you by your friend."
              isError={errorMsgForInviteCode}
              errorText={errorMsgForInviteCode}
              onChangeText={handleTextChange}
              onSubmitEditing={() => {
              }}
            />
            <BetterInput
              placeholder={'Mobile No.'}
              leftIcon="+91"
              keyboardType={'number-pad'}
              maxLength={PHONE_LENGTH.max}
              returnKeyType={'done'}
              descriptiveText="You’ll receive an OTP for verification"
              isError={errorMsgForMobile}
              errorText={errorMsgForMobile}
              value={mobile}
              onChangeText={handleMobileChange}
              onSubmitEditing={() => {
              }}
            />
            <BetterInput
              placeholder={'Email'}
              keyboardType={'email-address'}
              value={email}
              returnKeyType={'next'}
              descriptiveText="No spam, we promise!"
              isError={errorMsgForEmail}
              errorText={errorMsgForEmail}
              onChangeText={handleEmailTextChange}
              onSubmitEditing={() => {
              }}
            />
            <BetterInput
              placeholder={'Password'}
              value={password}
              returnKeyType={'done'}
              secureTextEntry={true}
              descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
              isError={errorMsgForPassword}
              errorText={errorMsgForPassword}
              onChangeText={handlePasswordChange}
              onSubmitEditing={() => {
              }}
            />
            <TouchableOpacity
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={styles.RegistrationButton}
              onPress={() => navigation.navigate('GuestOneTimePassword', { username: '', password: '' })}
            >
              <Text style={styles.RegisterButtonText}>REGISTER</Text>
            </TouchableOpacity>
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
              onPress={() => navigation.navigate('GuestLoginUsername')}
            >
              <Text style={styles.LoginTextOne}>Already a user?</Text>
              <Text style={styles.LoginTextTwo}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  )
}
