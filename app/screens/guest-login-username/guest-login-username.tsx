import * as React from 'react'
import { useEffect, useState } from 'react'
import {
  // InteractionManager,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native'

import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'

import { SafeAreaView } from 'react-native-safe-area-context'

import { styles } from './guest-login-username.styles'
import { validate } from '../../../app/utils/validate'
import { Button } from 'react-native-elements'
import { BetterInput, CardView } from '../../components'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import * as SecureStore from 'expo-secure-store'
// import { USER_NAME } from '../../models'
import { Device } from '../../utils'
import { Storage, USER_DATA } from '../../utils/secure-storage'

const BUTTON_ACTIVE_OPACITY = 0.6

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

export const GuestLoginUsername: React.FunctionComponent<LoginCredentialsProps> = ({ navigation }) => {
  const [emailMobileUsername, setEmailMobileUsername] = useState('')
  const [errorMsgForEmailMobileUsername, setErrorMsgForEmailMobileUsername] = useState('')

  // const emailRef = useRef(null)
  //
  // useFocusEffect(
  //   React.useCallback(() => {
  //     const task = InteractionManager.runAfterInteractions(() => {
  //       emailRef.current.focus()
  //     })
  //
  //     return () => task.cancel()
  //   }, []),
  // )
  useEffect(() => {
    if (__DEV__) {
      ;(async () => {
        const userData = await Storage.getLastUserDataAsync(USER_DATA)
        setEmailMobileUsername(userData.userName || '')
      })()
    }
    return () => {}
  }, [])
  const onSubmit = () => {
    Keyboard.dismiss()
    const error = validate(userNameConstraints, { emailMobileUsername })
    if (error && error.emailMobileUsername) {
      setErrorMsgForEmailMobileUsername(error.emailMobileUsername[0])
    } else {
      navigation.navigate('GuestLoginPassword', { username: emailMobileUsername })
    }
  }

  const handleOnTextChange = text => {
    setEmailMobileUsername(text)
    setErrorMsgForEmailMobileUsername('')
  }

  const goToContactUs = () => {
    navigation.navigate('WebView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <SafeAreaView style={styles.UserInfoContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Username'} />
      <StatusBar animated={true} barStyle={'light-content'} translucent={true} />
      <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
        <CardView style={styles.CardWrapper}>
          <View style={styles.LoginButtonContainer}>
            <Button
              title="Facebook"
              type="solid"
              raised={true}
              containerStyle={styles.SocialLoginButtonContainer}
              buttonStyle={styles.SocialLoginButton}
              titleStyle={styles.SocialLoginButtonText}
              onPress={() => {}}
              icon={
                <View style={styles.SocialLoginButtonIcon}>
                  <Facebook />
                </View>
              }
            />
            <Button
              title="Google"
              type="solid"
              raised={true}
              containerStyle={styles.SocialLoginButtonContainer}
              buttonStyle={styles.SocialLoginButton}
              titleStyle={styles.SocialLoginButtonText}
              onPress={() => {}}
              icon={
                <View style={styles.SocialLoginButtonIcon}>
                  <Google />
                </View>
              }
            />
          </View>
          <View>
            <Text style={styles.OptionDivider}>or</Text>
          </View>
          <View style={styles.MarginH10}>
            <BetterInput
              placeholder={'Email/Mobile/Username'}
              keyboardType={'email-address'}
              value={emailMobileUsername}
              returnKeyType={'next'}
              descriptiveText="No spam, we promise!"
              isError={errorMsgForEmailMobileUsername}
              errorText={errorMsgForEmailMobileUsername}
              onChangeText={handleOnTextChange}
              onSubmitEditing={onSubmit}
              autoFocus={true}
            />
          </View>
          <View style={styles.LoginButtonWrapperContainer}>
            <Button
              title="NEXT"
              type="solid"
              raised={true}
              disabled={!emailMobileUsername}
              buttonStyle={styles.NextButtonContainer}
              titleStyle={styles.NextText}
              onPress={onSubmit}
            />
          </View>
        </CardView>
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
    </SafeAreaView>
  )
}
