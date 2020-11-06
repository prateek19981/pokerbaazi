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
import config from '@config'
import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'

import { SafeAreaView } from 'react-native-safe-area-context'

import { styles } from './guest-login-username.styles'
import { Device, validate } from '@utils'
import { Button } from 'react-native-elements'
import { BetterInput, CardView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const BUTTON_ACTIVE_OPACITY = 0.6
const testID = 'StartScreen'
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

export const GuestLoginUsername: React.FunctionComponent<LoginCredentialsProps> = observer(({ navigation }) => {

  const store = useStores()
  const authDetails = store.AuthDetails
  const [emailMobileUsername, setEmailMobileUsername] = useState('')
  const [errorMsgForEmailMobileUsername, setErrorMsgForEmailMobileUsername] = useState('')
  const [isLoading, setIsLoading] = useState(false)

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
    (async () => {
      const username = await authDetails.getLastUsername()
      setEmailMobileUsername(username || '')
    })()
    return () => {
    }
  }, [authDetails])

  const onSubmit = () => {
    Keyboard.dismiss()
    setIsLoading(true)
    const error = validate(userNameConstraints, { emailMobileUsername })
    if (error && error.emailMobileUsername) {
      setIsLoading(false)
      setErrorMsgForEmailMobileUsername(error.emailMobileUsername[0])
    } else {
      setIsLoading(false)
      navigation.navigate('GuestLoginPassword', { username: emailMobileUsername })
    }
  }

  const handleOnTextChange = (text) => {
    setEmailMobileUsername(text)
    setErrorMsgForEmailMobileUsername('')
  }

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <SafeAreaView
      accessibilityLabel={testID}
      testID={testID}
      style={styles.Container}
      edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Username'} showBackButton={!config.IS_RELEASE}/>
      <StatusBar animated={true} barStyle={'light-content'} translucent={true}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        // keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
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
                onPress={() => {
                }}
                icon={
                  <View style={styles.SocialLoginButtonIcon}>
                    <Facebook/>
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
                onPress={() => {
                }}
                icon={
                  <View style={styles.SocialLoginButtonIcon}>
                    <Google/>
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
                editable={!isLoading}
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
