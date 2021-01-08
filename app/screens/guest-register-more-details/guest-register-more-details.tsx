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
} from '@utils'
import { BetterInput, CardView, ScreenHeader, StatusBar } from '@components'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useStores } from '@models'
import { useSignUpProvider } from '../../services/firebase-oauth/react-hooks'
import { useNavigation } from '@react-navigation/native'
import { USER_ALREADY_EXIST } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { Button } from 'react-native-elements'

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
  const [mobile, setMobile] = useState(getPhoneNumberWithoutCountryCode(phoneNumber) || '')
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
      // TODO: Need to remove name and password from payload, once server is updated
      setCreds({
        email,
        username,
        provider,
        'firebase_token': firebaseToken,
        'phno': getPhoneNumberWithCountryCode(mobile),
        'name': '',
        'pass': '',
        extras: { ...signUpParams },
      })
    }
  }

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign up success. MFA not required. Redirecting user to dashboard
        await rootStore.AuthDetails.login()
        if (!unmounted) setIsloading(false)
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'CUSTOM_MFA') {
        setIsloading(false)
        navigation.navigate('GuestOneTimePassword', {
          creds,
          phoneNo: getPhoneNumberWithCountryCode(mobile),
          flowType: FlowType.SignUpProvider,
          mfaType: MfaType.CustomMfa,
        })
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'FIREBASE_MFA') {
        setIsloading(false)
        navigation.navigate('GuestOneTimePassword', {
          creds,
          phoneNo: getPhoneNumberWithCountryCode(mobile),
          flowType: FlowType.SignUpProvider,
          mfaType: MfaType.FirebaseMfa,
        })
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (!!apiError && 'errCode' in apiError) {
      // If, user account not found, redirecting to signup flow
      if (apiError.errCode === USER_ALREADY_EXIST.errCode) {
        addSnackbar('User already exist', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(getMessage(apiError.errCode), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
    } else if (apiError) {
      console.log("Error in sign up provider", apiError)
      addSnackbar("Server error", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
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
            <BetterInput
              placeholder={'Mobile No.'}
              keyboardType={'number-pad'}
              leftIcon={countryCode}
              maxLength={maxLengthMobNumber}
              returnKeyType={'next'}
              descriptiveText="You’ll receive an OTP for verification"
              isError={errorMsgForMobile}
              errorText={errorMsgForMobile}
              value={mobile}
              onChangeText={handleMobileTextChange}
            />
            <BetterInput
              placeholder={'Username'}
              value={username}
              returnKeyType={'next'}
              descriptiveText="Cannot be changed later. Choose wisely!"
              isError={errorMsgForUsername}
              errorText={errorMsgForUsername}
              onChangeText={handleUsernameTextChanges}
            />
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
