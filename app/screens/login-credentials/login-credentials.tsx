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

import CardView from 'react-native-cardview'
import { TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context'

import { loginCredentialsStyles as styles } from './login-credentials.styles'
import { palette } from '../../theme/palette'

export interface LoginCredentialsProps {}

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
    <SafeAreaView style={styles.ParentContainer} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={ palette.blue_04 }/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.Fill}
      >
        <ScrollView
          contentContainerStyle={styles.ScrollContainer}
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
            <View style={styles.MarginH10}>
              <TextInput
                label="Email/Mobile/Username"
                error={false}
                style={styles.TextInput}
                value={emailMobileUsername}
                onChangeText={text => setEmailMobileUsername(text)}
                focusable={true}
                showSoftInputOnFocus={false}
                accessibilityValue={null}
              />
              { errorMsgForEmailMobileUsername.length > 0 && (<Text style={styles.ErrorText}>{'errorText'}</Text>) }
            </View>
            <View style={styles.LoginButtonWrapperContainer}>
              <TouchableOpacity
                activeOpacity={buttonActiveOpacity}
                style={styles.NextButtonContainer}
                onPress={onSubmit}
              >
                <Text style={styles.NextText}>Login</Text>
              </TouchableOpacity>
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
