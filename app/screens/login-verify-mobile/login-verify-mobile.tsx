import * as React from 'react'
import { useState } from 'react'
import { Keyboard, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native"
import CardView from 'react-native-cardview'

import styles from './login-verify-mobile.styles'
import { TextInput } from 'react-native-paper'
import { palette } from '../../theme/palette'

export interface LoginVerifyMobileScreenProps {
}

const MAX_LENGTH = 10
const cardSettings = {
  cardElevation: 12,
  maxElevation: 12,
  cornerRadius: 6,
}

export const LoginVerifyMobile: React.FunctionComponent<LoginVerifyMobileScreenProps> = props => {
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
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={ palette.blue_04 }/>
      <ScrollView
        contentContainerStyle={styles.ScrollContainer}
        keyboardShouldPersistTaps={'handled'}
      >
        <View
          style={styles.MiddleContainer}
        >
          <View style={styles.FormContainer}>
            <View style={styles.InputContainer}>
              <TextInput
                label="Mobile No."
                error={false}
                keyboardType={'number-pad'}
                maxLength={MAX_LENGTH}
                //descriptiveText="OTP will be sent to this number"
                style={styles.TextInput}
                value={mobile}
                onChangeText={text => handleTextChange(text)}
                focusable={true}
                showSoftInputOnFocus={false}
                accessibilityValue={null}
              />
              { errorMsgForMobile.length > 0 && (<Text style={styles.ErrorText}>{errorMsgForMobile}</Text>) }
            </View>
            <TouchableOpacity
              activeOpacity={1}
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
