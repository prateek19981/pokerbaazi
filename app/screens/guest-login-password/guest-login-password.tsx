import * as React from 'react'
import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import config from '@config'
import { styles } from './guest-login-password.styles'
import { getUserPasswordByUserName, SECURE_STORAGE_USER_DATA } from '../../utils/store-user-data'
import { RootNavigation, validate } from '@utils'
import { useStores } from '@models'
import { Button } from 'react-native-elements'
import { BetterInput, CardView } from '../../components'
import { useNavigation } from '@react-navigation/native'
import { ScreenHeader } from '@components'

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
  const navigation = useNavigation()
  const { username } = route.params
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
      await rootStore.login(username, password)
      !rootStore.isLoggedIn && setIsloading(false)
      // RootNavigation.navigate('RedirectRoute')
    }
  }

  useEffect(() => {
    // @ts-ignore
    const unsubscribe = navigation.addListener('appear', e => {
      navigation.setOptions({ stackAnimation: 'fade' })
    })

    return () => {
      unsubscribe()
      setIsloading(false)
    }
  }, [navigation])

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
    if (config.IS_DEV) {
      (async () => {
        const userPassword = await getUserPasswordByUserName(SECURE_STORAGE_USER_DATA, username)
        setPassword(userPassword || '')
        setErrorMsgForPassword('')
      })()
    }

    return () => {
      setIsloading(false)
      rootStore.loginError.length && rootStore.setLoginError('')
    }
  }, [rootStore, username])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Password'}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        // keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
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
                    isError={errorMsgForPassword || rootStore.loginError}
                    errorText={errorMsgForPassword || rootStore.loginError}
                    onChangeText={handleTextChange}
                    onSubmitEditing={onSubmit}
                    autoFocus={true}
                  />
                </View>
                <View style={styles.LoginView}>
                  <Button
                    title="LOGIN"
                    type="solid"
                    raised={true}
                    disabled={!password || !!rootStore.loginError || !!errorMsgForPassword || isLoading}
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
    </View>
  )
})
