import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomSafeAreaView, ScreenHeader, Button, CustomTouchableOpacity } from '@components'
import { countryCode, Device, TRACK_EVENTS, trackCustomEventFirebase, validate } from '@utils'
import { config } from '@config'
import { useStores } from '@models'

import { useLoginMobile } from './guest-login-mobile-number-hook'

import { makeStyles } from './guest-login-mobile-number.styles'
import { useTheme } from '@theme'

const MAX_LENGTH = 10

export interface LoginMobileNumberProps {
  navigation: any,
}

const signInConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: 10,
      maximum: 10,
      message: '^Invalid mobile number',
    },
  }
}

const screenId = 'LoginMobileNumberScreen'

export const GuestLoginMobileNumber: React.FunctionComponent<LoginMobileNumberProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const authDetails = store.AuthStore
  const { addListenForOTP } = store.OtpStore
  const { isLoading, submitLoginDetails } = useLoginMobile()
  const [mobile, setMobile] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')

  useEffect(() => {
    (async () => {
      const mobile = await authDetails.getLastMobile()
      setMobile(mobile || '')
    })()
  }, [authDetails])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(signInConstraints, { mobile })
    if (error?.mobile) {
      setErrorMsgForMobile(error.mobile[0])
    } else {
      addListenForOTP()
      submitLoginDetails(mobile)
      trackCustomEventFirebase(TRACK_EVENTS.LOGIN_MOBILE_ENTERED, store.AuthStore,
        {
          clicked_item_text: 'NEXT',
          clicked_item_section: screenId,
        }
      )
    }
  }

  const handleTextChange = (text) => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const goToContactUs = () => {
    props.navigation.navigate('BrowserView', {
      uri: Device.isFull ? config.SUPPORT : config.SUPPORT_FREE,
      title: 'Contact Us',
    })
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Login'}/>
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.CardWrapper}>
            <View style={[styles.MarginH10, styles.MarginV15]}>
              <BetterInput
                placeholder={'Mobile No.'}
                leftIcon={countryCode}
                keyboardType={'number-pad'}
                maxLength={MAX_LENGTH}
                returnKeyType={'done'}
                descriptiveText="You'll receive an OTP for verification"
                isError={errorMsgForMobile}
                errorText={errorMsgForMobile}
                value={mobile}
                onChangeText={handleTextChange}
                onSubmitEditing={() => {
                }}
              />
            </View>
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title="NEXT"
                type="solid"
                raised={true}
                buttonStyle={styles.NextButtonContainer}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                disabled={!mobile || isLoading}
                loading={isLoading}
                disabledStyle={styles.NextButtonContainerDisabled}
              />
            </View>
          </CardView>
          <CustomTouchableOpacity
            style={styles.LoginWithPhoneView}
            onPress={() => props.navigation.navigate('GuestLoginCredentials')}
          >
            <Text style={styles.LoginText}>Login using email/username</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={goToContactUs}>
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </CustomTouchableOpacity>
          <View style={styles.RegisterContainer}>
            <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={() => props.navigation.navigate('GuestRegister')}>
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomSafeAreaView>
  )
})
