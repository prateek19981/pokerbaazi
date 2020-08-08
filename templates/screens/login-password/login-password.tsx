import * as React from 'react'
import { useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Keyboard, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native'

import styles from './login-password.styles'
import { colors } from '../../../app/theme'
import { validate } from '../../../app/utils/validate'
import { useStores } from '../../../app/models'
import { Button } from 'react-native-elements'
import { InputComponent } from '../../components'
import { useNavigation } from "@react-navigation/native"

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

const BUTTON_ACTIVE_OPACITY = 0.6

export const LoginPassword: React.FunctionComponent<LoginWithPasswordScreenProps> = observer(
  ({ route }) => {
    const rootStore = useStores()
    const { userName } = route.params
    const [password, setPassword] = useState('')
    const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
    const navigation = useNavigation()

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

    const goToContactUs = () => {
      navigation.navigate('Webview', {
        uri: 'https://www.pokerbaazi.com/support',
        title: 'Contact Us'
      })
    }

    return (
      <View style={styles.Wrapper}>
        <StatusBar barStyle="light-content" translucent={false} backgroundColor={colors.palette.blue04}/>
        <ScrollView
          contentContainerStyle={styles.ScrollViewStyle}
          keyboardShouldPersistTaps={'handled'}
        >
          <View style={styles.CardViewParentView}>
            <View style={styles.TopContainer}>
              <View style={styles.FormContainer}>
                <View style={styles.InputContainer}>
                  <Text style={styles.EmailText}>{userName}</Text>
                  <InputComponent
                    placeholder={'Enter Password'}
                    iconVisible={true}
                    value={password}
                    returnKeyType={'done'}
                    secureTextEntry={true}
                    descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
                    isError={errorMsgForPassword || rootStore.loginError}
                    errorText={errorMsgForPassword || rootStore.loginError}
                    onChangeText={handleTextChange}
                    reference={null}
                    onSubmitEditing={onSubmit}
                  />
                </View>
                <View style={styles.LoginView}>
                  <Button
                    title='LOGIN'
                    type='solid'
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
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={styles.ForgotPasswordView}
              onPress={() => console.warn('navigateToResetPassword')}
            >
              <Text style={styles.ForgetPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={styles.LoginWithPhoneView}
              onPress={() => console.warn('navigateToVerifyMobile')}
            >
              <Text style={styles.LoginText}>Login using phone number</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={BUTTON_ACTIVE_OPACITY}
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
