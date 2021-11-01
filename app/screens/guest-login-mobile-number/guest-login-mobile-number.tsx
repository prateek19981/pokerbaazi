import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomSafeAreaView, ScreenHeader, Button } from '@components'
import { countryCode, Device, validate } from '@utils'
import { config } from '@config'
import { useStores } from '@models'

import { useLoginMobile } from './guest-login-mobile-number-hook'

import { styles } from './guest-login-mobile-number.styles'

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

export const GuestLoginMobileNumber: React.FunctionComponent<LoginMobileNumberProps> = observer((props) => {
  const rootStore = useStores()
  const authDetails = rootStore.AuthStore
  const { addListenForOTP } = rootStore.OtpStore
  const { isLoading, submitDetails } = useLoginMobile()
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
    if (error && error.mobile) {
      error.mobile && setErrorMsgForMobile(error.mobile[0])
    } else {
      addListenForOTP()
      submitDetails(mobile)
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
      uri: Device.isFree ? config.STATIC_SCREENS.SUPPORT_FREE : config.STATIC_SCREENS.SUPPORT,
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
              />
            </View>
          </CardView>
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            style={styles.LoginWithPhoneView}
            onPress={() => props.navigation.navigate('GuestLoginCredentials')}
          >
            <Text style={styles.LoginText}>Login using email/username</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            style={styles.ContactTextContainer}
            onPress={goToContactUs}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.RegisterContainer}>
            <TouchableOpacity
              hitSlop={styles.RegisterBtnHitSlop}
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              onPress={() => props.navigation.navigate('GuestRegister')}
            >
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomSafeAreaView>
  )
})
