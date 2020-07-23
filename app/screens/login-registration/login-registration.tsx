import React, {useRef, useState} from 'react'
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
// import {LoginInput} from '../../../components'
import CardView from 'react-native-cardview'
import { SafeAreaView } from 'react-native-safe-area-context'

import Facebook from '../login-credentials/assets/facebook-logo.svg'
import Google from '../login-credentials/assets/google-logo.svg'
import styles from './login-registration.styles'
import { palette } from '../../theme/palette'

export interface LoginRegistrationScreenProps {
}

const buttonActiveOpacity = 0.6
const maxLengthMobNumber = 10

const cardSettings = {
  cardMaxElevation: 10,
  mainCardElevation: 10,
  cardElevation: 2,
  cornerRadius: 6,
}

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

  const mobileRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  const handleMobileTextChange = text => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleMobileSubmitEditing = () => console.warn('handleMobileSubmitEditing')

  const handleEmailTextChanges = text => {
    setEmail(text)
    setErrorMsgForEmail('')
  }

  const handleEmailSubmitEditing = () => console.warn('handleEmailSubmitEditing')

  const handlePasswordChanges = text => {
    setPassword(text)
    setErrorMsgForPassword('')
  }

  const handlePasswordSubmitEditing = () => console.warn('handlePasswordSubmitEditing')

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
          <CardView
            cardElevation={cardSettings.mainCardElevation}
            cornerRadius={cardSettings.cornerRadius}
            style={styles.Form}
          >
            <View style={styles.LoginButtonContainer}>
              <CardView
                cardMaxElevation={cardSettings.cardMaxElevation}
                style={[styles.GoogleCardViewContainer, {marginRight: 10}]}
                cardElevation={cardSettings.cardElevation}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Facebook/>
                  <Text style={styles.FacebookText}>Facebook</Text>
                </TouchableOpacity>
              </CardView>
              <CardView
                cardMaxElevation={cardSettings.cardMaxElevation}
                style={styles.GoogleCardViewContainer}
                cardElevation={cardSettings.cardElevation}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Google/>
                  <Text style={styles.GoogleText}>Google</Text>
                </TouchableOpacity>
              </CardView>
            </View>
            <Text style={styles.OptionDivider}>or</Text>
            {/*<LoginInput*/}
            {/*  placeholder={'Mobile No.'}*/}
            {/*  keyboardType={'number-pad'}*/}
            {/*  maxLength={maxLengthMobNumber}*/}
            {/*  returnKeyType={'done'}*/}
            {/*  descriptiveText="You’ll receive an OTP for verification"*/}
            {/*  isError={errorMsgForMobile}*/}
            {/*  errorText={"errorText"}*/}
            {/*  value={mobile}*/}
            {/*  onChangeText={handleMobileTextChange}*/}
            {/*  reference={mobileRef}*/}
            {/*  onSubmitEditing={handleMobileSubmitEditing}*/}
            {/*/>*/}
            {/*<LoginInput*/}
            {/*  placeholder={'Email'}*/}
            {/*  keyboardType={'email-address'}*/}
            {/*  value={email}*/}
            {/*  returnKeyType={'next'}*/}
            {/*  descriptiveText="No spam, we promise!"*/}
            {/*  isError={errorMsgForEmail}*/}
            {/*  errorText={"errorText"}*/}
            {/*  onChangeText={handleEmailTextChanges}*/}
            {/*  reference={emailRef}*/}
            {/*  onSubmitEditing={handleEmailSubmitEditing}*/}
            {/*/>*/}
            {/*<LoginInput*/}
            {/*  placeholder={'Password'}*/}
            {/*  iconVisible={true}*/}
            {/*  value={password}*/}
            {/*  returnKeyType={'done'}*/}
            {/*  secureTextEntry={true}*/}
            {/*  descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"*/}
            {/*  isError={errorMsgForPassword}*/}
            {/*  errorText={"errorText"}*/}
            {/*  onChangeText={handlePasswordChanges}*/}
            {/*  reference={passwordRef}*/}
            {/*  onSubmitEditing={handlePasswordSubmitEditing}*/}
            {/*/>*/}
            <TouchableOpacity
              activeOpacity={1}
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
              <Text style={[styles.LoginTextTwo, {textAlign: 'right'}]}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
