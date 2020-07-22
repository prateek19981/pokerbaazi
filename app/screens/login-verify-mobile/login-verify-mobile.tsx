import * as React from 'react'
import { useRef, useState } from 'react'
import { Keyboard, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native"
import CardView from 'react-native-cardview'

import styles from './login-verify-mobile.styles'
// import {LoginInput} from '../../../components'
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

  const mobileRef = useRef(null)

  const onSubmit = async () => {
    Keyboard.dismiss()
    setErrorMsgForMobile('')
  }

  const handleSubmitEditing = () => Keyboard.dismiss()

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
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps={'handled'}
      >
        <CardView
          style={styles.MiddleContainer}
          cardElevation={cardSettings.cardElevation}
          maxElevation={cardSettings.maxElevation}
          cornerRadius={cardSettings.cornerRadius}
        >
          <View style={styles.FormContainer}>
            <View style={styles.InputContainer}>
              {/*<LoginInput*/}
              {/*  placeholder={'Mobile No.'}*/}
              {/*  keyboardType={'number-pad'}*/}
              {/*  maxLength={MAX_LENGTH}*/}
              {/*  returnKeyType={'done'}*/}
              {/*  descriptiveText="OTP will be sent to this number"*/}
              {/*  isError={errorMsgForMobile}*/}
              {/*  errorText={"errorText"}*/}
              {/*  value={mobile}*/}
              {/*  onChangeText={handleTextChange}*/}
              {/*  reference={mobileRef}*/}
              {/*  onSubmitEditing={handleSubmitEditing}*/}
              {/*/>*/}
            </View>
            <TouchableOpacity
              activeOpacity={1}
              style={styles.NextButtonContainer}
              onPress={onSubmit}
            >
              <Text style={styles.NextText}>GET OTP</Text>
            </TouchableOpacity>
          </View>
        </CardView>
      </ScrollView>
    </View>
  )
}
