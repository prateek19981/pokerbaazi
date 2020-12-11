import * as React from 'react'
import { useRef, useState } from 'react'
import {
  InteractionManager,
  Keyboard, KeyboardAvoidingView, Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { observer } from 'mobx-react-lite'
import { useFocusEffect } from '@react-navigation/native'

import { styles } from './account.styles'
import MobileLogo from './assets/mobile-logo.svg'
import Envelope from './assets/envelope-logo.svg'
import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'

import { BetterInput, CardView } from '../../../../components'
import { Otp } from '../../../guest-one-time-password/guest-one-time-password'
import { colors, Icon } from '@theme'

export interface AccountScreenProps {
}

export const Account: React.FunctionComponent<AccountScreenProps> = observer(props => {
  const [email, setEmail] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')

  const [form, setFormState] = useState({
    email: '',
  })

  const handleTextChange = (text) => {
    setEmail(text)
    setFormState({ ...form, email: text })
    if (/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/.test(text)) {
      if (text.length >= 10 && text.length <= 50) {
        setEmail(text)
        setFormState({ ...form, email: text })
      } else {
        setErrorMsgForEmail('Invalid email length')
      }
    } else {
      setErrorMsgForEmail('Invalid email id')
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
      keyboardVerticalOffset={64}
      style={styles.KeyboardView}>
      <ScrollView style={styles.ContentContainer}>
        <View style={styles.MobileVerificationWrapper}>
          <MobileLogo/>
          <View>
            <Text style={styles.MobileVerificationVerificationText}>
              Your mobile number is verified
            </Text>
            <Text style={styles.MobileVerificationMobileNumber}>+91 9910209188</Text>
          </View>
          <View style={styles.MobileVerificationVerificationMark}>
            <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22} style={styles.MobileVerificationVerificationLogo}/>
          </View>
        </View>
        <CardView style={styles.VerifyEmailWrapper}>
          <View style={styles.VerifyEmailEnvelopeLogoWrapper}>
            <View style={styles.VerifyEmailEnvelopeLogoContainer}>
              <Envelope/>
            </View>
            <Text style={styles.VerifyEmailVerificationText}>Verify your email address</Text>
          </View>
          <View style={[styles.LoginButtonContainer, styles.LobbyButtonPosition]}>
            <CardView disabled style={styles.GoogleCardViewContainer}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.GoogleButtonContainer}
                onPress={() => {
                }}
              >
                <Facebook/>
                <Text style={styles.FacebookText}>Facebook</Text>
              </TouchableOpacity>
            </CardView>
            <CardView disabled style={styles.GoogleCardViewContainer}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.GoogleButtonContainer}
                onPress={() => {
                }}
              >
                <Google/>
                <Text style={styles.GoogleText}>Google</Text>
              </TouchableOpacity>
            </CardView>
          </View>
          <View style={{}}>
            <Text style={styles.OptionDivider}>or</Text>
          </View>
          <View style={styles.EmailInputWrapper}>
            <View style={styles.EmailInputInputWrapper}>
              <BetterInput
                placeholder={'Email'}
                value={email}
                returnKeyType={'done'}
                keyboardType={'number-pad'}
                descriptiveText="No spam, we promise!"
                isError={errorMsgForEmail}
                errorText={errorMsgForEmail}
                onChangeText={handleTextChange}
                autoFocus
                onSubmitEditing={() => Keyboard.dismiss()}
              />
            </View>
            <TouchableOpacity
              activeOpacity={0.6}
              style={styles.EmailInputOtpButton}
              onPress={() => {
              }}
            >
              <Text style={styles.EmailInputOtpButtonText}>Send OTP</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.OtpInputWrapper}>
            <Otp shouldAutoFocus={false}/>
          </View>
          <TouchableOpacity
            activeOpacity={0.6}
            style={styles.VerifyButton}
            onPress={() => {
            }}
          >
            <Text style={styles.VerifyButtonText}>Send OTP</Text>
          </TouchableOpacity>
        </CardView>
      </ScrollView>
    </KeyboardAvoidingView>
  )
})
