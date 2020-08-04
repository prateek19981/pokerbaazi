import * as React from 'react'
import { useRef, useState } from 'react'
import {
  InteractionManager,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { observer } from 'mobx-react-lite'
import { useFocusEffect } from '@react-navigation/native'

import styles from './account.styles'
import MobileLogo from './assets/mobile-logo.svg'
import VerificationMark from './assets/verification-check.svg'
import Envelope from './assets/envelope-logo.svg'
import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'

import { InputComponent } from '../../../../components'
import FormHelper from '../../../../../app/utils/form-helper'
import { Otp } from '../../../index'

export interface AccountScreenProps {
}

export const Account: React.FunctionComponent<AccountScreenProps> = observer(props => {
  const [email, setEmail] = useState('')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const emailRef = useRef(null)

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        emailRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

  const [form, setFormState] = useState({
    email: '',
  })

  const fm = new FormHelper(
    {
      email: {
        presence: true,
        format: {
          pattern: '^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
          message: '^Invalid email id ',
        },
        length: {
          minimum: 10,
          maximum: 50,
          message: '^Invalid email length',
        },
      },
    },

    {
      email: form.email,
    },
  )

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={120}
      style={styles.Flex}
    >
      <ScrollView>
        <View style={styles.MobileVerificationWrapper}>
          <MobileLogo/>
          <View>
            <Text style={styles.MobileVerificationVerificationText}>
              Your mobile number is verified
            </Text>
            <Text style={styles.MobileVerificationMobileNumber}>+91 9910209188</Text>
          </View>
          <View style={styles.MobileVerificationVerificationMark}>
            <VerificationMark style={styles.MobileVerificationVerificationLogo}/>
          </View>
        </View>
        <View style={styles.VerifyEmailWrapper}>
          <View style={styles.VerifyEmailEnvelopeLogoWrapper}>
            <View style={styles.VerifyEmailEnvelopeLogoContainer}>
              <Envelope/>
            </View>
            <Text style={styles.VerifyEmailVerificationText}>Verify your email address</Text>
          </View>
          <View style={[styles.LoginButtonContainer, styles.LobbyButtonPosition]}>
            <View style={styles.GoogleCardViewContainer}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.GoogleButtonContainer}
                onPress={() => {
                }}
              >
                <Facebook/>
                <Text style={styles.FacebookText}>Facebook</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.GoogleCardViewContainer}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.GoogleButtonContainer}
                onPress={() => {
                }}
              >
                <Google/>
                <Text style={styles.GoogleText}>Google</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{}}>
            <Text style={styles.OptionDivider}>or</Text>
          </View>
          <View style={styles.EmailInputWrapper}>
            <View style={styles.EmailInputInputWrapper}>
              <InputComponent
                placeholder={'Email'}
                value={email}
                returnKeyType={'done'}
                descriptiveText="No spam, we promise!"
                isError={errorMsgForEmail}
                errorText={fm.showErrors('email')}
                onChangeText={text => {
                  setEmail(text)
                  setFormState({ ...form, email: text })
                  setErrorMsgForEmail('')
                }}
                reference={emailRef}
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
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
})
