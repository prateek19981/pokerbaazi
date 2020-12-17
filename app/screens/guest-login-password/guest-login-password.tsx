import * as React from 'react'
import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { config } from '@config'
import { styles } from './guest-login-password.styles'
import { Device, RootNavigation, validate } from '@utils'
import { useStores } from '@models'
import { Button } from 'react-native-elements'
import { StatusBar, BetterInput, CardView } from '../../components'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { ScreenHeader } from '@components'
import { SafeAreaView } from 'react-native-safe-area-context'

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
  const store = useStores()
  const authDetails = store.AuthDetails
  const pokerTables = store.PokerTables
  const navigation = useNavigation()
  const { username = '' } = route.params
  const [password, setPassword] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
  const [isLoading, setIsloading] = useState<boolean>(false)

  const onSubmit = async () => {

    setIsloading(true)
    Keyboard.dismiss()

    const error = validate(passwordConstraints, { password })

    if (error && error.password) {

      setErrorMsgForPassword(error.password[0])
      setIsloading(false)

    } else {

      // If we don't set navigation animation explicitly to 'fade',
      // then it will apply common stack animation, as if we were
      // navigating back. We don't want that.
      // navigation.setOptions({ stackAnimation: 'fade' })

      const loginResult: any = await authDetails.login(username, password)
      if (loginResult && loginResult.message) {
        setErrorMsgForPassword(loginResult.message)
        setIsloading(false)
      }

      // navigation.setOptions(null)

    }

  }

  useEffect(() => {
    (async () => {
      const userPassword = await authDetails.getLastPassword(username)
      setPassword(userPassword || '')
      setErrorMsgForPassword('')
    })()

    return () => {
      setIsloading(false)
    }
  }, [authDetails, username])

  const handleTextChange = (text) => {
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
      <ScreenHeader title={'Password'}/>
      <StatusBar barStyle={'light-content'} translucent={true}/>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.CardViewParentView}>
            <CardView style={styles.TopContainer}>
              <View style={styles.FormContainer}>
                <View style={styles.InputContainer}>
                  <Text style={styles.EmailText}>{username}</Text>
                  <BetterInput
                    placeholder={'Enter Password'}
                    value={password}
                    returnKeyType={'done'}
                    secureTextEntry={true}
                    descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
                    isError={errorMsgForPassword}
                    errorText={errorMsgForPassword}
                    onChangeText={handleTextChange}
                    onSubmitEditing={onSubmit}
                    autoFocus={true}
                    editable={!isLoading}
                  />
                </View>
                <View style={styles.LoginView}>
                  <Button
                    title="LOGIN"
                    type="solid"
                    raised={true}
                    disabled={!password || isLoading}
                    buttonStyle={styles.NextButtonContainer}
                    titleStyle={styles.NextText}
                    onPress={onSubmit}
                    loading={isLoading}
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
