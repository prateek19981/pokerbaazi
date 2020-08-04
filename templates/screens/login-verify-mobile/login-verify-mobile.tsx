import * as React from 'react'
import { useState } from 'react'
import { Keyboard, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native'

import styles from './login-verify-mobile.styles'
import { colors } from '../../../app/theme'
import { InputComponent } from '../../components'

export interface LoginVerifyMobileScreenProps {
}

const BUTTON_ACTIVE_OPACITY = 0.6
const MAX_LENGTH = 10

export const LoginVerifyMobile: React.FunctionComponent<LoginVerifyMobileScreenProps> = () => {
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const [mobile, setMobile] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    setErrorMsgForMobile('')
  }

  const handleTextChange = text => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  return (
    <View style={styles.Wrapper}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={colors.palette.blue_04}/>
      <ScrollView
        contentContainerStyle={styles.ScrollContainer}
        keyboardShouldPersistTaps={'handled'}
      >
        <View
          style={styles.MiddleContainer}
        >
          <View style={styles.FormContainer}>
            <View style={styles.InputContainer}>
              <InputComponent
                placeholder={'Mobile No.'}
                keyboardType={'number-pad'}
                maxLength={MAX_LENGTH}
                returnKeyType={'done'}
                descriptiveText="OTP will be sent to this number"
                isError={errorMsgForMobile}
                errorText={errorMsgForMobile}
                value={mobile}
                onChangeText={handleTextChange}
                reference={null}
                onSubmitEditing={() => {
                }}
              />
            </View>
            <TouchableOpacity
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={styles.NextButtonContainer}
              onPress={onSubmit}
            >
              <Text style={styles.NextText}>GET OTP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}
