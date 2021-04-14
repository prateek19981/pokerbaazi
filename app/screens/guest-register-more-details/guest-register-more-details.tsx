import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './guest-register-more-details.styles'
import {
  countryCode,
  Device,
  FlowType,
  getMessage,
  getPhoneNumberWithCountryCode,
  getPhoneNumberWithoutCountryCode,
  getSignUpParams,
  MfaType,
  validate,
  getLoginMethod, addRegisterEvent
} from '@utils'
import { BetterInput, CardView, ScreenHeader, StatusBar } from '@components'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useStores } from '@models'
import { useSignUpProvider } from '../../services/firebase-oauth/react-hooks'
import { useNavigation } from '@react-navigation/native'
import { USER_ALREADY_EXIST } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { Button } from 'react-native-elements'
import { Sentry } from '@services'

export interface GuestVerifyUserDetailsProps {
  route?: any
}

const registrationConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: 10,
      maximum: 10,
      message: '^Invalid mobile length',
    },
  },
  username: {
    presence: true,
    length: {
      minimum: 3,
      message: '^Invalid username length',
    },
  },
}

const buttonActiveOpacity = 0.6
const maxLengthMobNumber = 10

export const GuestRegisterMoreDetails: React.FunctionComponent<GuestVerifyUserDetailsProps> = (props) => {
  const navigation = useNavigation()
  const { firebaseToken, provider, phoneNumber, email } = props.route?.params
  const [mobile, setMobile] = useState('')
  const [emailAddress, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [errorMsgForUsername, setErrorMsgForUsername] = useState('')
  const { apiError, apiStatus, creds, setCreds } = useSignUpProvider()
  const [isLoading, setIsloading] = useState<boolean>(false)
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  const onSubmit = async () => {
    setIsloading(true)
    Keyboard.dismiss()
    const error = validate(registrationConstraints, { mobile, username })
    if (error && (error.mobile || error.username)) {
      setIsloading(false)
      error.mobile && setErrorMsgForMobile(error.mobile[0])
      error.username && setErrorMsgForUsername(error.username[0])
    } else {
      const signUpParams = await getSignUpParams()
      setCreds({
        email,
        username,
        provider,
        'firebase_token': firebaseToken,
        'phno': { 'number': Number(mobile), 'country_code': countryCode },
        'extras': { ...signUpParams },
      })
    }
  }

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (apiStatus && typeof apiStatus === 'object') {
        if ('status' in apiStatus) {
          await rootStore.AuthDetails.saveFirebaseToken(apiStatus.customToken)
          // Sign up success. MFA not required. Redirecting user to dashboard
          await rootStore.AuthDetails.login()
          addRegisterEvent(getLoginMethod(provider)).then(() => {})
          if (!unmounted) setIsloading(false)
        } else if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          setIsloading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            phoneNo: mobile,
            flowType: FlowType.SignUpProvider,
            mfaType: MfaType.CustomMfa,
          })
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          setIsloading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            phoneNo: mobile,
            flowType: FlowType.SignUpProvider,
            mfaType: MfaType.FirebaseMfa,
          })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      Sentry.log('Authentication - Register Provider: user key = ' + username + ', error = ' + JSON.stringify(apiError))
    }
    setIsloading(false)
  }, [apiError])

  const handleMobileTextChange = text => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const handleUsernameTextChanges = text => {
    setUsername(text)
    setErrorMsgForUsername('')
  }

  const handleTermsAndConditionsButton = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/terms-and-conditions',
      title: 'Terms and Conditions',
    })
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Few More Details'} />
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Mobile No.'}
                keyboardType={'number-pad'}
                leftIcon={countryCode}
                maxLength={maxLengthMobNumber}
                returnKeyType={'next'}
                descriptiveText="You’ll receive an OTP for verification"
                isError={errorMsgForMobile}
                errorText={errorMsgForMobile}
                value={phoneNumber || mobile}
                editable={!phoneNumber}
                onChangeText={handleMobileTextChange}
              />
            </View>
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Username'}
                value={username}
                returnKeyType={'next'}
                descriptiveText="Cannot be changed later. Choose wisely!"
                isError={errorMsgForUsername}
                errorText={errorMsgForUsername}
                onChangeText={handleUsernameTextChanges}
              />
            </View>
            <View style={styles.Input}>
              <BetterInput
                placeholder={'Email'}
                keyboardType={'email-address'}
                value={email || emailAddress}
                returnKeyType={'next'}
                descriptiveText="Enter your email address"
                onChangeText={setEmail}
                autoFocus={false}
                editable={!email}
              />
            </View>
            <View style={styles.RegistrationButton}>
              <Button
                title="REGISTER"
                type="solid"
                raised={true}
                disabled={ !mobile || !username || isLoading}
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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
