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

import { styles } from './guest-login-username-password.styles'
import { Device, validate } from '@utils'
import { Button } from 'react-native-elements'
import { BetterInput, CardView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useLoginCredentials } from './guest-login-username-password-hook'
import isEmpty from 'lodash/isEmpty'
import { signInCreds } from '../../services/firebase-oauth'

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

export interface LoginUsernamePasswordProps {
  navigation: any
}

export const GuestLoginUsernamePassword: React.FunctionComponent<LoginUsernamePasswordProps> = observer(({ navigation }) => {

  const store = useStores()
  const authDetails = store.AuthDetails
  const [emailUsername, setEmailUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
  const { isLoading, submitDetails } = useLoginCredentials()

  // TODO: Need to prefill username from last login
  // useEffect(() => {
  //   (async () => {
  //     const username = await authDetails.getLastUsername()
  //     setEmailUsername(username || '')
  //   })()
  //   return () => {
  //   }
  // }, [authDetails])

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
