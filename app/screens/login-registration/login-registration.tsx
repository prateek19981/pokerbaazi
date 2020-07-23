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
import { SafeAreaView } from 'react-native-safe-area-context'

import Facebook from '../login-credentials/assets/facebook-logo.svg'
import Google from '../login-credentials/assets/google-logo.svg'
import styles from './login-registration.styles'
import { palette } from '../../theme/palette'
import { TextInput, Card } from "react-native-paper"

export interface LoginRegistrationScreenProps {
}

const buttonActiveOpacity = 0.6
const maxLengthMobNumber = 10

export const LoginRegistration: React.FunctionComponent<LoginRegistrationScreenProps> = (props) => {
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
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

  const handlePasswordChanges = text => {
    setPassword(text)
    setErrorMsgForPassword('')
  }

  const goToRegisterationWithInvite = () => console.warn('registrationWithInvite')

  const goToLogin = () => console.warn('loginCredential')

  return (
    <SafeAreaView style={styles.Wrapper} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={ palette.blue_04 }/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.KeyboardAvoidingViewStyle}
      >
        <ScrollView
          contentContainerStyle={styles.ScrollViewContentContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <View
            style={styles.Form}
          >
            <View style={styles.LoginButtonContainer}>
              <Card
                style={[styles.GoogleCardViewContainer, {marginRight: 10}]}
                focusable={false}
                accessibilityValue={null}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Facebook/>
                  <Text style={styles.FacebookText}>Facebook</Text>
                </TouchableOpacity>
              </Card>
              <Card
                style={styles.GoogleCardViewContainer}
                focusable={false}
                accessibilityValue={null}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Google/>
                  <Text style={styles.GoogleText}>Google</Text>
                </TouchableOpacity>
              </Card>
            </View>
            <Text style={styles.OptionDivider}>or</Text>
            <TextInput
              label="Mobile No."
              error={false}
              keyboardType={'number-pad'}
              maxLength={maxLengthMobNumber}
              //descriptiveText="You’ll receive an OTP for verification"
              style={styles.TextInput}
              value={mobile}
              onChangeText={text => handleMobileTextChange(text)}
              focusable={true}
              showSoftInputOnFocus={false}
              accessibilityValue={null}
            />
            { errorMsgForMobile.length > 0 && (<Text style={styles.ErrorTextForTextInput}>{errorMsgForMobile}</Text>) }
            <TextInput
              label="Email."
              error={false}
              keyboardType={'email-address'}
              //descriptiveText="No spam, we promise!"
              style={styles.TextInput}
              value={email}
              onChangeText={text => handleEmailTextChanges(text)}
              focusable={true}
              showSoftInputOnFocus={false}
              accessibilityValue={null}
            />
            { errorMsgForEmail.length > 0 && (<Text style={styles.ErrorTextForTextInput}>{errorMsgForEmail}</Text>) }
            <TextInput
              label="Password"
              error={false}
              //descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
              style={styles.TextInput}
              value={password}
              secureTextEntry
              onChangeText={text => handlePasswordChanges(text)}
              focusable={true}
              showSoftInputOnFocus={false}
              accessibilityValue={null}
            />
            { errorMsgForPassword.length > 0 && (<Text style={styles.ErrorTextForTextInput}>{errorMsgForPassword}</Text>) }

            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.RegistrationButton}
              onPress={onSubmit}
            >
              <Text style={styles.RegisterButtonText}>REGISTER</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.TNCButton}
              onPress={() => console.warn('handleTNCButton')}
            >
              <Text style={styles.TermsTextOne}>
                By registering, I agree to PokerBaazi's{' '}
                <Text style={styles.TermsTextTwo}>T&Cs</Text>
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.ContactTextContainer}
            onPress={() => console.warn('handleContactUsBtn')}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.LoginContainer}>
            <TouchableOpacity
              hitSlop={styles.HitSlop}
              activeOpacity={buttonActiveOpacity}
              onPress={goToRegisterationWithInvite}
            >
              <Text style={styles.LoginTextOne}>Invited by a friend?</Text>
              <Text style={styles.LoginTextTwo}>Enter Code</Text>
            </TouchableOpacity>
            <TouchableOpacity
              hitSlop={styles.HitSlop}
              activeOpacity={buttonActiveOpacity}
              onPress={goToLogin}
            >
              <Text style={styles.LoginTextOne}>Already a user?</Text>
              <Text style={[styles.LoginTextTwo, {textAlign: 'right'}]}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
