import * as React from 'react'
import { useEffect, useState } from 'react'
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

import { styles } from './guest-login-credentials.styles'
import { Device, validate } from '@utils'
import { Button } from 'react-native-elements'
import { BetterInput, CardView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useLoginCredentials } from './guest-login-credentials-hook'
import isEmpty from 'lodash/isEmpty'
import { signInCreds } from '../../services/firebase-oauth'
import { config } from '@config'
// import { GuestLoginProvider } from '../guest-login-providers/guest-login-provider'

const CODE_LENGTH = { min: 4, max: 16 }
const BUTTON_ACTIVE_OPACITY = 0.6
const usernamePasswordConstraints = {
  emailUsername: {
    presence: true,
    length: {
      minimum: 5,
      maximum: 50,
      message: '^Invalid email/username length',
    },
  },
  password: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: `^Your password must between ${CODE_LENGTH.min} to ${CODE_LENGTH.max} characters`,
    },
  },
}

export interface LoginCredentialsProps {
  navigation: any
}

export const GuestLoginCredentials: React.FunctionComponent<LoginCredentialsProps> = observer(({ navigation }) => {

  const store = useStores()
  const authDetails = store.AuthDetails
  const [emailUsername, setEmailUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
  const { isLoading, submitDetails } = useLoginCredentials()

  useEffect(() => {
    (async () => {
      const username = await authDetails.getLastUsername()
      const password = await authDetails.getLastPassword(username)
      setEmailUsername(username || '')
      setPassword(password || '')
    })()
  }, [authDetails])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(usernamePasswordConstraints, { emailUsername, password })
    if (!isEmpty(error)) {
      if (error.emailUsername) {
        setErrorMsgForEmailUsername(error.emailUsername[0])
      }
      if (error.password) {
        setErrorMsgForPassword(error.password[0])
      }
    } else {
      submitDetails(emailUsername, password)
    }
  }

  const handleEmailUsernameChange = (text) => {
    setEmailUsername(text)
    setErrorMsgForEmailUsername('')
  }

  const handlePasswordChange = (text) => {
    setPassword(text)
    errorMsgForPassword.length && setErrorMsgForPassword('')
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Login'}/>
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.CardWrapper}>
            {/* {(!Device.isRelease || !Device.isIOS) && */}
            {/* <View> */}
            {/*  <GuestLoginProvider /> */}
            {/*  <Text style={styles.OptionDivider}>or</Text> */}
            {/* </View> */}
            {/* } */}
            <BetterInput
              placeholder={'Username or Email'}
              keyboardType={'email-address'}
              value={emailUsername}
              returnKeyType={'next'}
              descriptiveText="Enter your registered email address or username"
              isError={errorMsgForEmailUsername}
              errorText={errorMsgForEmailUsername}
              onChangeText={handleEmailUsernameChange}
              onSubmitEditing={onSubmit}
              autoFocus={false}
              editable={!isLoading}
            />
            <View style={styles.PasswordWrapper}>
              <BetterInput
                placeholder={'Password'}
                value={password}
                returnKeyType={'done'}
                secureTextEntry={true}
                descriptiveText="Enter your password"
                isError={errorMsgForPassword}
                errorText={errorMsgForPassword}
                onChangeText={handlePasswordChange}
                onSubmitEditing={onSubmit}
                autoFocus={false}
                editable={!isLoading}
                maxLength={CODE_LENGTH.max}
              />
            </View>
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title="SUBMIT"
                type="solid"
                raised={true}
                disabled={!emailUsername || !password || isLoading}
                buttonStyle={styles.NextButtonContainer}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
          </CardView>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.LoginWithPhoneNumber}
            onPress={() => navigation.navigate('GuestLoginMobileNumber')}
          >
            <Text style={styles.LoginText}>Login using phone number</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.ContactTextContainer}
            onPress={() => navigation.navigate('GuestForgotPassword')}
          >
            <Text style={styles.ContactTextOne}>Forgot Password?</Text>
            <Text style={styles.ContactTextTwo}>Reset</Text>
          </TouchableOpacity>
          <View style={styles.RegisterContainer}>
            <TouchableOpacity
              hitSlop={styles.RegisterBtnHitSlop}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              onPress={() => navigation.navigate('GuestRegister')}
            >
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
