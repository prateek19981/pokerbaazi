import * as React from 'react'
import { useRef, useState } from "react"
import {
  InteractionManager,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from "react-native"

import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'

import { SafeAreaView } from 'react-native-safe-area-context'

import { loginUsernameStyles as styles } from './login-username.styles'
import { palette } from '../../theme/palette'
import { validate } from '../../utils'
import { Button, Input } from 'react-native-elements'
import { useFocusEffect } from "@react-navigation/native"

const buttonActiveOpacity = 0.6

const userNameConstraints = {
  emailMobileUsername: {
    presence: true,
    length: {
      minimum: 3,
      maximum: 50,
      message: '^Invalid email/Mobile/Username length',
    },
  },
}

export interface LoginCredentialsProps {
  navigation: any
}

export const LoginUsername: React.FunctionComponent<LoginCredentialsProps> = ({ navigation }) => {
  const [emailMobileUsername, setEmailMobileUsername] = useState('')
  const [errorMsgForEmailMobileUsername, setErrorMsgForEmailMobileUsername] = useState('')
  const emailRef = useRef(null)

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        emailRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

  const onSubmit = () => {
    Keyboard.dismiss()
    const error = validate(userNameConstraints, { emailMobileUsername })
    if (error && error.emailMobileUsername) {
      setErrorMsgForEmailMobileUsername(error.emailMobileUsername[0])
    } else {
      navigation.navigate('LoginPassword', { userName: emailMobileUsername })
    }
  }

  const handleOnTextChange = text => {
    setEmailMobileUsername(text)
    setErrorMsgForEmailMobileUsername('')
  }

  const goToContactUs = () => {
    navigation.navigate('Webview', {
      uri: 'https://www.pokerbaazi.com/tds-policy',
      title: 'TDS Policy'
    })
  }

  return (
    <SafeAreaView style={styles.UserInfoContainer} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={palette.blue04}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.Fill}
      >
        <ScrollView
          contentContainerStyle={styles.ScrollContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <View
            style={styles.CardWrapper}
          >
            <View style={styles.LoginButtonContainer}>
              <Button
                title='Facebook'
                type='solid'
                raised={true}
                containerStyle={styles.SocialLoginButtonContainer}
                buttonStyle={styles.SocialLoginButton}
                titleStyle={styles.SocialLoginButtonText}
                onPress={() => console.warn('navigateToDrawer')}
                icon={<View style={styles.SocialLoginButtonIcon}><Facebook/></View>}
              />
              <Button
                title='Google'
                type='solid'
                raised={true}
                containerStyle={styles.SocialLoginButtonContainer}
                buttonStyle={styles.SocialLoginButton}
                titleStyle={styles.SocialLoginButtonText}
                onPress={() => console.warn('navigateToDrawer')}
                icon={<View style={styles.SocialLoginButtonIcon}><Google/></View>}
              />
            </View>
            <View>
              <Text style={styles.OptionDivider}>or</Text>
            </View>
            <View style={styles.MarginH10}>
              <Input
                placeholder='Email/Mobile/Username'
                placeholderTextColor={palette.darkGrey}
                errorMessage={errorMsgForEmailMobileUsername}
                onChangeText={handleOnTextChange}
                value={emailMobileUsername}
                onSubmitEditing={onSubmit}
                inputStyle={styles.TextInput}
                errorStyle={styles.ErrorText}
                ref={emailRef}
              />
            </View>
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title='NEXT'
                type='solid'
                raised={true}
                disabled={!emailMobileUsername}
                buttonStyle={styles.NextButtonContainer}
                titleStyle={styles.NextText}
                onPress={onSubmit}
              />
            </View>

          </View>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.ContactTextContainer}
            onPress={goToContactUs}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.RegisterContainer}>
            <TouchableOpacity
              hitSlop={styles.RegisterBtnHitSlop}
              activeOpacity={buttonActiveOpacity}
              onPress={() => console.warn('navigateToRegister')}
            >
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
