import * as React from 'react'
import { useRef, useState } from "react"
import { observer } from 'mobx-react-lite'
import { InteractionManager, Keyboard, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native"

import styles from './login-password.styles'
import { palette } from '../../theme/palette'
import { validate } from '../../utils'
import { useStores } from '../../models'
import { Button, Input } from 'react-native-elements'
import ViewIcon from './assets/visibility-icon.svg'
import { useFocusEffect, useNavigation } from "@react-navigation/native"

const passwordConstraints = {
  password: {
    presence: true,
    length: {
      minimum: 6,
      maximum: 16,
      message: '^Your password must between 6 to 16 characters',
    },
  },
}

export interface LoginWithPasswordScreenProps {
  route: any
}

const buttonActiveOpacity = 0.6

export const LoginPassword: React.FunctionComponent<LoginWithPasswordScreenProps> = observer(
  ({ route }) => {
    const rootStore = useStores()
    const { userName } = route.params
    const [password, setPassword] = useState('')
    const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
    const [isPasswordVisible, setPasswordVisible] = useState(false)
    const passwordRef = useRef(null)
    const navigation = useNavigation()

    useFocusEffect(
      React.useCallback(() => {
        const task = InteractionManager.runAfterInteractions(() => {
          passwordRef.current.focus()
        })

        return () => task.cancel()
      }, []),
    )

    const onSubmit = async () => {
      Keyboard.dismiss()
      const error = validate(passwordConstraints, { password })
      if (error && error.password) {
        setErrorMsgForPassword(error.password[0])
      } else {
        rootStore.authenticateUser({ userName, password })
      }
    }

    const handleTextChange = text => {
      setPassword(text)
      errorMsgForPassword.length && setErrorMsgForPassword('')
      rootStore.loginError.length && rootStore.setLoginError('')
    }

    const togglePasswordVisibility = () => {
      setPasswordVisible(!isPasswordVisible)
    }

    const goToContactUs = () => {
      navigation.navigate('Webview', {
        uri: 'https://www.pokerbaazi.com/support',
        title: 'Contact Us'
      })
    }

    return (
      <View style={styles.Wrapper}>
        <StatusBar barStyle="light-content" translucent={false} backgroundColor={palette.blue04} />
        <ScrollView
          contentContainerStyle={styles.ScrollViewStyle}
          keyboardShouldPersistTaps={'handled'}
        >
          <View style={styles.CardViewParentView}>
            <View style={styles.TopContainer}>
              <View style={styles.FormContainer}>
                <View style={styles.InputContainer}>
                  <Text style={styles.EmailText}>{userName}</Text>
                  <Input
                    placeholder="Enter Password"
                    errorMessage={errorMsgForPassword || rootStore.loginError}
                    onChangeText={handleTextChange}
                    value={password}
                    onSubmitEditing={onSubmit}
                    errorStyle={styles.ErrorText}
                    inputStyle={styles.TextInput}
                    ref={passwordRef}
                    secureTextEntry={!isPasswordVisible}
                    rightIcon={
                      <TouchableOpacity onPress={togglePasswordVisibility} style={{ width: 20 }}>
                        <ViewIcon />
                      </TouchableOpacity>
                    }
                    rightIconContainerStyle={{ width: 20, marginBottom: -10 }}
                  />
                </View>
                <View style={styles.LoginView}>
                  <Button
                    title="LOGIN"
                    type="solid"
                    raised={true}
                    disabled={!password || !!rootStore.loginError || !!errorMsgForPassword}
                    buttonStyle={styles.NextButtonContainer}
                    titleStyle={styles.NextText}
                    onPress={onSubmit}
                  />
                </View>
              </View>
            </View>
          </View>
          <View style={styles.MiddleContainer}>
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.ForgotPasswordView}
              onPress={() => console.warn('navigateToResetPassword')}
            >
              <Text style={styles.ForgetPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.LoginWithPhoneView}
              onPress={() => console.warn('navigateToVerifyMobile')}
            >
              <Text style={styles.LoginText}>Login using phone number</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.HelpContactUsView}
              onPress={goToContactUs}
            >
              <Text style={styles.HelpText}>Need Help?</Text>
              <Text style={styles.ContactText}> Contact Us</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    )
  },
)
