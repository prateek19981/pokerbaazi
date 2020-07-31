import * as React from 'react'
import {useState} from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'

import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'

// import { Card } from 'react-native-paper'
import {SafeAreaView} from 'react-native-safe-area-context'

import {loginUsernameStyles as styles} from './login-username.styles'
import {palette} from '../../theme/palette'
// import { LoginInput } from '../../components'
import {validate} from '../../utils/validate'
import testID from '../../utils/test-id'

const buttonActiveOpacity = 0.6

const userNameConstraints = {
  emailMobileUsername: {
    presence: true,
    length: {
      minimum: 3,
      maximum: 50,
      message: '^Invalid email/Mobile/Username length',
    },
  }
}

export interface LoginCredentialsProps {
  navigation: any
}

export const LoginUsername: React.FunctionComponent<LoginCredentialsProps> = ({navigation}) => {
  const [emailMobileUsername, setEmailMobileUsername] = useState('')
  const [errorMsgForEmailMobileUsername, setErrorMsgForEmailMobileUsername] = useState('')

  const onSubmit = () => {
    Keyboard.dismiss()
    const error = validate(userNameConstraints, {emailMobileUsername})
    if (error && error.emailMobileUsername) {
      setErrorMsgForEmailMobileUsername(error.emailMobileUsername[0])
    } else {
      navigation.navigate('LoginPassword', {userName: emailMobileUsername})
    }
  }

  const handleOnTextChange = text => {
    setEmailMobileUsername(text)
    setErrorMsgForEmailMobileUsername('')
  }

  return (
    <SafeAreaView style={styles.ParentContainer} edges={Platform.OS === 'ios' ? ['bottom'] : []} {...testID('StartScreen')}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={palette.blue_04} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.Fill}
      >
        <ScrollView
          contentContainerStyle={styles.ScrollContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <View
            style={styles.CardWrapper}
          >
            <View style={styles.LoginButtonContainer}>
              <View
                style={styles.GoogleCardViewContainer}
                // focusable={false}
                // accessibilityValue={null}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Facebook/>
                  <Text style={styles.FacebookText}>Facebook</Text>
                </TouchableOpacity>
              </View>
              <View
                style={styles.GoogleCardViewContainer}
                // focusable={false}
                // accessibilityValue={null}
              >
                <TouchableOpacity
                  activeOpacity={buttonActiveOpacity}
                  style={styles.GoogleButtonContainer}
                  onPress={() => console.warn('navigateToDrawer')}
                >
                  <Google/>
                  <Text style={styles.GoogleText}>Google</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View>
              <Text style={styles.OptionDivider}>or</Text>
            </View>
            <View style={styles.MarginH10}>
              <TextInput
                placeholder={'Email/Mobile/Username'}
                value={emailMobileUsername}
                returnKeyType={'next'}
                // isError={errorMsgForEmailMobileUsername}
                // errorText={errorMsgForEmailMobileUsername}
                onChangeText={text => handleOnTextChange(text)}
                // reference={null}
                onSubmitEditing={onSubmit}
              />
              {/* <TextInput */}
              {/*  label="Email/Mobile/Username" */}
              {/*  error={false} */}
              {/*  style={styles.TextInput} */}
              {/*  value={emailMobileUsername} */}
              {/*  onChangeText={text => handleOnTextChange(text)} */}
              {/*  focusable={true} */}
              {/*  showSoftInputOnFocus={false} */}
              {/*  accessibilityValue={null} */}
              {/* /> */}
              {/* { errorMsgForEmailMobileUsername.length > 0 && (<Text style={styles.ErrorText}>{errorMsgForEmailMobileUsername}</Text>) } */}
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
          </View>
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
