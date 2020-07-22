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

import styles from './login-invite-registration.styles'
import CardView from 'react-native-cardview'
import WalletIcon from './assets/wallet-icon.svg'
import { useNavigation } from '@react-navigation/native'
import { palette } from '../../theme/palette'
import {SafeAreaView} from 'react-native-safe-area-context'

export interface LoginRegistrationInviteScreenProps {
}

const btnActiveOpacity = 0.6
const codLength = {min: 10, max: 10}
const phoneLength = {min: 10, max: 10}

const cardSettings = {
  cardElevation: 10,
  cornerRadius: 6,
}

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

  const inviteCodeRef = useRef(null)
  const mobileRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  const isNext = false

  const handleTextChange = text => {
    setInviteCode(text)
    setErrorMsgForInviteCode('')
  }

  const handleSubmitEditing = () => isNext && mobileRef.current.focus()

  const handleMobileChange = text => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleMobileSubmitEditing = () => isNext && emailRef.current.focus()

  const handleEmailTextChange = text => {
    setEmail(text)
    setErrorMsgForEmail('')
  }

  const handleEmailSubmitEditing = () => isNext && passwordRef.current.focus()

  const handlePasswordChange = text => {
    setPassword(text)
    setErrorMsgForPassword('')
  }

  const handlePasswordSubmitEditing = () => Keyboard.dismiss()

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
          <CardView
            cardElevation={cardSettings.cardElevation}
            cornerRadius={cardSettings.cornerRadius}
            style={styles.Form}
          >
            {/*<LoginInput*/}
            {/*  placeholder={'Invite Code'}*/}
            {/*  value={inviteCode}*/}
            {/*  maxLength={codLength.max}*/}
            {/*  returnKeyType={'next'}*/}
            {/*  descriptiveText="Your invite code given to you by your friend."*/}
            {/*  isError={errorMsgForInviteCode}*/}
            {/*  errorText={"errorText"}*/}
            {/*  onChangeText={handleTextChange}*/}
            {/*  reference={inviteCodeRef}*/}
            {/*  onSubmitEditing={handleSubmitEditing}*/}
            {/*/>*/}
            {/*<LoginInput*/}
            {/*  placeholder={'Mobile No.'}*/}
            {/*  keyboardType={'number-pad'}*/}
            {/*  maxLength={phoneLength.max}*/}
            {/*  returnKeyType={'done'}*/}
            {/*  descriptiveText="You’ll receive an OTP for verification"*/}
            {/*  isError={errorMsgForMobile}*/}
            {/*  errorText={"errorText"}*/}
            {/*  value={mobile}*/}
            {/*  onChangeText={handleMobileChange}*/}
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
            {/*  onChangeText={handleEmailTextChange}*/}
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
            {/*  onChangeText={handlePasswordChange}*/}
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
              activeOpacity={btnActiveOpacity}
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
