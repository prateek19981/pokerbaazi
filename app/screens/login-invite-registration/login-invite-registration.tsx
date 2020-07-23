import React, { useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { TextInput, Card } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'


import styles from './login-invite-registration.styles'
import { palette } from '../../theme/palette'

import WalletIcon from './assets/wallet-icon.svg'

export interface LoginRegistrationInviteScreenProps {
}

const btnActiveOpacity = 0.6
const codLength = {min: 10, max: 10}
const phoneLength = {min: 10, max: 10}

export const LoginInviteRegistration: React.FunctionComponent<LoginRegistrationInviteScreenProps> = (props) => {
  const navigation = useNavigation()

  const [inviteCode, setInviteCode] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForInviteCode, setErrorMsgForInviteCode] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
  }

  const handleTextChange = text => {
    setInviteCode(text)
    setErrorMsgForInviteCode('')
  }

  const handleMobileChange = text => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleEmailTextChange = text => {
    setEmail(text)
    setErrorMsgForEmail('')
  }

  const handlePasswordChange = text => {
    setPassword(text)
    setErrorMsgForPassword('')
  }

  const handleTNCBtn = () => {
    navigation.navigate('WebView', {
      headerTitle: 'Terms & Conditions',
      uri: 'https://pokerbaazi.com',
    })
  }

  const handleContactUsBtn = () => {
    navigation.navigate('WebView', {
      headerTitle: 'Contact Us',
      uri: 'https://pokerbaazi.com',
    })
  }
  const goToLoginCredScreen = () => navigation.navigate('loginCredential')

  return (
    <SafeAreaView style={styles.Wrapper} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={ palette.blue_04 }/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.Fill}
      >
        <ScrollView
          contentContainerStyle={styles.ScrollContainer}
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
          <View
            style={styles.Form}
          >
            <TextInput
              label="Invite Code"
              error={false}
              maxLength={codLength.max}
              //descriptiveText="Your invite code given to you by your friend."
              style={styles.TextInput}
              value={inviteCode}
              onChangeText={text => handleTextChange(text)}
              focusable={true}
              showSoftInputOnFocus={false}
              accessibilityValue={null}
            />
            { errorMsgForInviteCode.length > 0 && (<Text style={styles.ErrorText}>{errorMsgForInviteCode}</Text>) }
            <TextInput
              label="Mobile No."
              error={false}
              keyboardType={'number-pad'}
              maxLength={phoneLength.max}
              //descriptiveText="You’ll receive an OTP for verification"
              style={styles.TextInput}
              value={mobile}
              onChangeText={text => handleMobileChange(text)}
              focusable={true}
              showSoftInputOnFocus={false}
              accessibilityValue={null}
            />
            { errorMsgForMobile.length > 0 && (<Text style={styles.ErrorText}>{errorMsgForMobile}</Text>) }
            <TextInput
              label="Email."
              error={false}
              keyboardType={'email-address'}
              maxLength={codLength.max}
              //descriptiveText="No spam, we promise!"
              style={styles.TextInput}
              value={email}
              onChangeText={text => handleEmailTextChange(text)}
              focusable={true}
              showSoftInputOnFocus={false}
              accessibilityValue={null}
            />
            { errorMsgForEmail.length > 0 && (<Text style={styles.ErrorText}>{errorMsgForEmail}</Text>) }
            <TextInput
              label="Password"
              error={false}
              maxLength={codLength.max}
              //descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
              style={styles.TextInput}
              value={password}
              secureTextEntry
              onChangeText={text => handlePasswordChange(text)}
              focusable={true}
              showSoftInputOnFocus={false}
              accessibilityValue={null}
            />
            { errorMsgForPassword.length > 0 && (<Text style={styles.ErrorText}>{errorMsgForPassword}</Text>) }

            <TouchableOpacity
              activeOpacity={btnActiveOpacity}
              style={styles.RegistrationButton}
              onPress={onSubmit}
            >
              <Text style={styles.RegisterButtonText}>REGISTER</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={btnActiveOpacity}
              style={styles.TNCBtnContainer}
              onPress={handleTNCBtn}
            >
              <Text style={styles.TermsTextOne}>
                By registering, I agree to PokerBaazi's{' '}
                <Text style={styles.TermsTextTwo}>T&Cs</Text>
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            activeOpacity={btnActiveOpacity}
            style={styles.ContactTextContainer}
            onPress={handleContactUsBtn}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.LoginContainer}>
            <TouchableOpacity
              hitSlop={styles.HitSlop}
              activeOpacity={btnActiveOpacity}
              onPress={goToLoginCredScreen}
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
