import * as React from 'react'
import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { styles } from './guest-login-password.styles'
import { validate } from '../../../app/utils/validate'
import { USER_PASSWORD, useStores } from '../../../app/models'
import { Button } from 'react-native-elements'
import { BetterInput, CardView } from '../../components'
import { useNavigation } from '@react-navigation/native'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import * as SecureStore from 'expo-secure-store'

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

export const GuestLoginPassword: React.FunctionComponent<LoginWithPasswordScreenProps> = observer(({ route }) => {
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
    navigation.navigate('WebView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  useEffect(() => {
    if (__DEV__) {
      ;(async () => {
        const userPassword = await SecureStore.getItemAsync(USER_PASSWORD)
        setPassword(userPassword || '')
        setErrorMsgForPassword('')
      })()
    }
    return () => {}
  }, [])

  return (
    <View style={styles.Wrapper}>
      <ScreenHeader title={'Password'} />
      <ScrollView contentContainerStyle={styles.ScrollViewStyle} keyboardShouldPersistTaps={'handled'}>
        <View style={styles.CardViewParentView}>
          <CardView style={styles.TopContainer}>
            <View style={styles.FormContainer}>
              <View style={styles.InputContainer}>
                <Text style={styles.EmailText}>{userName}</Text>
                <BetterInput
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
                  autoFocus={true}
                />
              </View>
              <View style={styles.LoginView}>
                <Button
                  title="LOGIN"
                  type="solid"
                  raised={true}
                  disabled={!password || !!rootStore.loginError || !!errorMsgForPassword || rootStore.isLoading}
                  buttonStyle={styles.NextButtonContainer}
                  titleStyle={styles.NextText}
                  onPress={() => onSubmit()}
                  loading={rootStore.isLoading}
                />
              </View>
            </View>
          </CardView>
        </View>
        <View style={styles.MiddleContainer}>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.ForgotPasswordView}
            onPress={() => navigation.navigate('GuestResetPassword')}
          >
            <Text style={styles.ForgetPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.LoginWithPhoneView}
            onPress={() => navigation.navigate('GuestVerifyMobile')}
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
})
