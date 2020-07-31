import * as React from 'react'
import { useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Keyboard, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native'

import styles from '../login-with-password/login-with-password.styles'
import { palette } from '../../theme/palette'
import { TextInput } from 'react-native-paper'
import { validate } from '../../utils/validate'
import { useStores } from '../../models'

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
  navigation: any
}

const buttonActiveOpacity = 0.6

export const LoginWithPassword: React.FunctionComponent<LoginWithPasswordScreenProps> = observer(
  ({ route, navigation }) => {
    const rootStore = useStores()
    const { userName } = route.params
    const [password, setPassword] = useState('')
    const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
    const [buttonEnabled, setButtonEnabled] = useState(true)

    const onSubmit = async () => {
      Keyboard.dismiss()
      const error = validate(passwordConstraints, { password })
      if (error && error.password) {
        setButtonEnabled(false)
        setErrorMsgForPassword(error.password[0])
      } else {
        rootStore.authenticateUser({ userName, password })
      }
    }

    const handleTextChange = text => {
      setButtonEnabled(true)
      setPassword(text)
      errorMsgForPassword.length && setErrorMsgForPassword('')
      rootStore.loginError.length && rootStore.setLoginError('')
    }

    return (
      <View style={styles.Wrapper}>
        <StatusBar barStyle="light-content" translucent={false} backgroundColor={palette.blue_04} />
        <ScrollView
          contentContainerStyle={styles.ScrollViewStyle}
          keyboardShouldPersistTaps={'handled'}
        >
          <View style={styles.CardViewParentView}>
            <View style={styles.TopContainer}>
              <View style={styles.FormContainer}>
                <View style={styles.InputContainer}>
                  <Text style={styles.EmailText}>{userName}</Text>
                  <TextInput
                    label="Enter Password"
                    error={false}
                    style={styles.TextInput}
                    value={password}
                    secureTextEntry
                    onChangeText={text => handleTextChange(text)}
                    focusable={true}
                    showSoftInputOnFocus={false}
                    accessibilityValue={null}
                  />
                  {errorMsgForPassword.length > 0 && (
                    <Text style={styles.ErrorText}>{errorMsgForPassword}</Text>
                  )}
                  {rootStore.loginError.length > 0 && (
                    <Text style={styles.ErrorText}>{rootStore.loginError}</Text>
                  )}
                </View>
                <View style={styles.LoginView}>
                  <TouchableOpacity
                    activeOpacity={buttonActiveOpacity}
                    style={styles.NextButtonContainer}
                    onPress={onSubmit}
                    disabled={!buttonEnabled}
                  >
                    <Text style={styles.NextText}>Login</Text>
                  </TouchableOpacity>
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
              onPress={() => console.warn('handleNeedHelpBtn')}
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
