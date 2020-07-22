import * as React from 'react'
import {useRef, useState} from 'react'
import {observer} from 'mobx-react-lite'
import {Keyboard, ScrollView, StatusBar, Text, TouchableOpacity, View,} from 'react-native'
import {LoginInput} from '../../../components'
import styles from '../login-with-password/login-with-password.styles'
import CardView from 'react-native-cardview'
import {TouchableFont} from '../../../components/'
import {Color} from '../../../utils/colors'

export interface LoginWithPasswordScreenProps {
  route: any
}

const buttonActiveOpacity = 0.6
const helpURI = 'https://pokerbaazi.com'

const cardSettings = {
  cardElevation: 12,
  maxElevation: 12,
  cornerRadius: 6,
}

export const LoginWithPassword: React.FunctionComponent<LoginWithPasswordScreenProps> = observer(
  props => {
    const username = props.route.params.username
    const [password, setPassword] = useState('')
    const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
    const [buttonEnabled, setButtonEnabled] = useState(false)

    const onSubmit = async () => {
      setButtonEnabled(true)
      Keyboard.dismiss()
    }

    const passwordRef = useRef(null)

    const handleTextChange = text => {
      setPassword(text)
      setErrorMsgForPassword('')
    }

    const handleSubmitEditing = () => Keyboard.dismiss()

    return (
      <View style={styles.Wrapper}>
        <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04}/>
        <ScrollView
          contentContainerStyle={styles.ScrollViewStyle}
          keyboardShouldPersistTaps={'handled'}
        >
          <View style={styles.CardViewParentView}>
            <CardView
              style={styles.TopContainer}
              cardElevation={cardSettings.cardElevation}
              maxElevation={cardSettings.maxElevation}
              cornerRadius={cardSettings.cornerRadius}
            >
              <View style={styles.FormContainer}>
                <View style={styles.InputContainer}>
                  <Text style={styles.EmailText}>{username}</Text>
                  <LoginInput
                    placeholder={'Enter Password'}
                    iconVisible={true}
                    value={password}
                    returnKeyType={'done'}
                    secureTextEntry={true}
                    isError={errorMsgForPassword}
                    errorText={"errorText"}
                    onChangeText={handleTextChange}
                    reference={passwordRef}
                    onSubmitEditing={handleSubmitEditing}
                  />
                </View>
                <View style={styles.LoginView}>
                  <TouchableFont
                    onPressRelease={async () => {
                      await onSubmit()
                    }}
                    buttonStyle={styles.NextButtonContainer}
                    text={'Login'}
                    textStyle={styles.NextText}
                    isEnabled={buttonEnabled}
                  />
                </View>
              </View>
            </CardView>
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
