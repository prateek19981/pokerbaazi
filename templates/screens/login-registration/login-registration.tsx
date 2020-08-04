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

import Facebook from '../login-username/assets/facebook-logo.svg'
import Google from '../login-username/assets/google-logo.svg'
import styles from './login-registration.styles'
import { colors } from '../../../app/theme'
import { InputComponent, CardView } from '../../components'

export interface LoginRegistrationScreenProps {
}

const buttonActiveOpacity = 0.6
const maxLengthMobNumber = 10

export const LoginRegistration: React.FunctionComponent<LoginRegistrationScreenProps> = () => {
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
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={colors.palette.blue_04}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.KeyboardAvoidingViewStyle}
      >
        <ScrollView
          contentContainerStyle={styles.ScrollViewContentContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <CardView
            style={styles.Form}
          >
            <View style={styles.LoginButtonContainer}>
              <View
                style={[styles.GoogleCardViewContainer, styles.CardPosition]}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Facebook width={16}/>
                  <Text style={styles.FacebookText}>Facebook</Text>
                </TouchableOpacity>
              </View>
              <View
                style={styles.GoogleCardViewContainer}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Google width={16}/>
                  <Text style={styles.GoogleText}>Google</Text>
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.OptionDivider}>or</Text>
            <InputComponent
              placeholder={'Mobile No.'}
              keyboardType={'number-pad'}
              maxLength={maxLengthMobNumber}
              returnKeyType={'done'}
              descriptiveText="You’ll receive an OTP for verification"
              isError={errorMsgForMobile}
              errorText={errorMsgForMobile}
              value={mobile}
              onChangeText={handleMobileTextChange}
              reference={null}
              onSubmitEditing={() => {
              }}
            />
            <InputComponent
              placeholder={'Email'}
              keyboardType={'email-address'}
              value={email}
              returnKeyType={'next'}
              descriptiveText="No spam, we promise!"
              isError={errorMsgForEmail}
              errorText={errorMsgForEmail}
              onChangeText={handleEmailTextChanges}
              reference={null}
              onSubmitEditing={() => {
              }}
            />
            <InputComponent
              placeholder={'Password'}
              iconVisible={true}
              value={password}
              returnKeyType={'done'}
              secureTextEntry={true}
              descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
              isError={errorMsgForPassword}
              errorText={errorMsgForPassword}
              onChangeText={handlePasswordChanges}
              reference={null}
              onSubmitEditing={() => {
              }}
            />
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
          </CardView>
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
              <Text style={[styles.LoginTextTwo, styles.LoginTextPosition]}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
