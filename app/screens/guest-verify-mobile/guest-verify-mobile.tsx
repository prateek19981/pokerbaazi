import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { BetterInput, CardView, ScreenHeader } from '@components'
import { countryCode } from '@utils'
import { config } from '@config'

import { styles } from './guest-verify-mobile.styles'

export interface LoginVerifyMobileScreenProps {}

const MAX_LENGTH = 10

export const GuestVerifyMobile: React.FunctionComponent<LoginVerifyMobileScreenProps> = () => {
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [mobile, setMobile] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    setErrorMsgForMobile('')
  }

  const handleTextChange = (text) => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Verify mobile'}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.ScrollContainer}
          keyboardShouldPersistTaps={'handled'}
        >
          <CardView
            style={styles.MiddleContainer}
          >
            <View style={styles.FormContainer}>
              <View style={styles.InputContainer}>
                <BetterInput
                  placeholder={'Mobile No.'}
                  leftIcon={countryCode}
                  keyboardType={'number-pad'}
                  maxLength={MAX_LENGTH}
                  returnKeyType={'done'}
                  descriptiveText="OTP will be sent to this number"
                  isError={errorMsgForMobile}
                  errorText={errorMsgForMobile}
                  value={mobile}
                  onChangeText={handleTextChange}
                  onSubmitEditing={() => {
                  }}
                />
              </View>
              <TouchableOpacity
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                style={styles.NextButtonContainer}
                onPress={onSubmit}
              >
                <Text style={styles.NextText}>GET OTP</Text>
              </TouchableOpacity>
            </View>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}
