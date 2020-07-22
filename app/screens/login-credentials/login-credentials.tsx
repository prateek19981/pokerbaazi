import * as React from 'react'
import {useRef, useState} from 'react'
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
import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'
import {LoginInput} from '../../../components'
import CardView from 'react-native-cardview'
import {loginCredentialsStyles as styles} from './login-credentials.styles'

import {TouchableFont} from '../../../components/'
import {Color} from '../../../utils/colors'
import {SafeAreaView} from 'react-native-safe-area-context'

export interface LoginCredentialsProps {
}

const buttonActiveOpacity = 0.6

const cardSettings = {
  mainCardElevation: 10,
  cardElevation: 2,
  cardMaxElevation: 10,
  mainCornerRadius: 6,
}

export const LoginCredentials: React.FunctionComponent<LoginCredentialsProps> = props => {
  const [emailMobileUsername, setEmailMobileUsername] = useState('')
  const [errorMsgForEmailMobileUsername, setErrorMsgForEmailMobileUsername] = useState('')

  const emailMobileUsernameRef = useRef(null)

  const onSubmit = async () => {
    Keyboard.dismiss()
  }

  const handleOnTextChange = text => {
    setEmailMobileUsername(text)
    setErrorMsgForEmailMobileUsername('')
  }

  const handleSubmitEditing = () => {
    Keyboard.dismiss()
  }

  return (
    <SafeAreaView style={styles.parentContainer} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.fill}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <CardView
            cardElevation={cardSettings.mainCardElevation}
            cornerRadius={cardSettings.mainCornerRadius}
            style={styles.CardWrapper}
          >
            <View style={styles.LoginButtonContainer}>
              <CardView
                cardMaxElevation={cardSettings.cardMaxElevation}
                style={styles.GoogleCardViewContainer}
                cardElevation={cardSettings.cardElevation}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Facebook/>
                  <Text style={styles.FacebookText}>Facebook</Text>
                </TouchableOpacity>
              </CardView>
              <CardView
                cardMaxElevation={cardSettings.cardMaxElevation}
                style={styles.GoogleCardViewContainer}
                cardElevation={cardSettings.cardElevation}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Google/>
                  <Text style={styles.GoogleText}>Google</Text>
                </TouchableOpacity>
              </CardView>
            </View>
            <View>
              <Text style={styles.OptionDivider}>or</Text>
            </View>
            <View style={styles.marginH10}>
              <LoginInput
                placeholder={'Email/Mobile/Username'}
                value={emailMobileUsername}
                returnKeyType={'next'}
                isError={errorMsgForEmailMobileUsername}
                errorText={"errorText"}
                onChangeText={handleOnTextChange}
                reference={emailMobileUsernameRef}
                onSubmitEditing={handleSubmitEditing}
              />
            </View>
            <View style={styles.loginBtnContainer}>
              <TouchableFont
                onPressRelease={onSubmit}
                buttonStyle={styles.NextButtonContainer}
                text={'Login'}
                textStyle={styles.NextText}
              />
            </View>
          </CardView>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.ContactTextContainer}
            onPress={() => console.warn('gotoWebView')}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.RegisterContainer}>
            <TouchableOpacity
              hitSlop={styles.registerBtnHitSlop}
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
