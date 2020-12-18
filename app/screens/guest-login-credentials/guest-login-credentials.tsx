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

const BUTTON_ACTIVE_OPACITY = 0.6
const usernamePasswordConstraints = {
  emailUsername: {
    presence: true,
    length: {
      minimum: 3,
      maximum: 50,
      message: '^Invalid email/username length',
    },
  },
  password: {
    presence: true,
    length: {
      minimum: 6,
      maximum: 16,
      message: '^Your password must between 6 to 16 characters',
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
  const [isLoadingOldAuthentication, setIsLoadingOldAuthentication] = useState<boolean>(false)

  useEffect(() => {
    if (config.AUTH_METHOD === 'old') {
      (async () => {
        const username = await authDetails.getLastUsername()
        const password = await authDetails.getLastPassword(username)
        setEmailUsername(username || '')
        setPassword(password || '')
      })()
    }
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
      if (config.AUTH_METHOD === 'new') {
        submitDetails(emailUsername, password)
      }
      if (config.AUTH_METHOD === 'old') {
        setIsLoadingOldAuthentication(true)
        const loginResult: any = await authDetails.login(emailUsername, password)
        if (loginResult && loginResult.message) {
          setErrorMsgForPassword(loginResult.message)
          setIsLoadingOldAuthentication(false)
        }
      }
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

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Login Using Password'}/>
      <StatusBar barStyle={'light-content'} translucent={true}/>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.CardWrapper}>
            <BetterInput
              placeholder={'Username/Email Address'}
              keyboardType={'email-address'}
              value={emailUsername}
              returnKeyType={'next'}
              descriptiveText="Enter your registered email address or username"
              isError={errorMsgForEmailUsername}
              errorText={errorMsgForEmailUsername}
              onChangeText={handleEmailUsernameChange}
              onSubmitEditing={onSubmit}
              autoFocus={true}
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
                autoFocus={true}
                editable={!isLoading}
              />
            </View>
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title="NEXT"
                type="solid"
                raised={true}
                disabled={!emailUsername || !password || isLoading || isLoadingOldAuthentication}
                buttonStyle={styles.NextButtonContainer}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                loading={isLoading || isLoadingOldAuthentication}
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
            onPress={goToContactUs}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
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
