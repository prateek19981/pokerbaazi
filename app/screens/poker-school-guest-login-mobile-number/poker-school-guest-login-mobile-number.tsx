import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CustomSafeAreaView,
  ScreenHeader,
  Button,
  CustomTouchableOpacity,
  CustomImage,
} from '@components'
import { countryCode, Device, images, TRACK_EVENTS, trackCustomEvent, validate } from '@utils'
import { config } from '@config'
import { useStores } from '@models'

import { useLoginMobile } from '../guest-login-mobile-number/guest-login-mobile-number-hook'

import { styles } from './poker-school-guest-login-mobile-number.styles'

const MAX_LENGTH = 10

export interface PokerSchoolLoginMobileNumberProps {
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
  },
}

const screenId = 'LoginMobileNumberScreen'

export const PokerSchoolGuestLoginMobileNumber: React.FunctionComponent<PokerSchoolLoginMobileNumberProps> = observer((props) => {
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
    if (error && error.mobile) {
      error.mobile && setErrorMsgForMobile(error.mobile[0])
    } else {
      addListenForOTP()
      submitLoginDetails(mobile)
      trackCustomEvent(TRACK_EVENTS.LOGIN_MOBILE_ENTERED, store.AuthStore,
        {
          clicked_item_text: 'NEXT',
          clicked_item_section: screenId,
        },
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

  // edges={Device.isIOS ? ['bottom'] : []}
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Login'} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardContainer}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ScreenContainer}>
            <View style={styles.PokerSchoolLogoTextContainer}>
              <CustomImage style={styles.PokerSchoolLogo} source={images['poker-school-logo']} />
              <View style={styles.PokerSchoolTextContainer}>
                <Text style={styles.PokerSchoolText}>Poker School:</Text>
                <Text style={styles.PokerSchoolSubText}>Learn the game on the go!</Text>
              </View>
            </View>
            <Text style={styles.WelcomeText}>Welcome back, Let’s get back to learning</Text>
            <View style={styles.InputContainer}>
              <BetterInput
                placeholder={'Mobile Number'}
                leftIcon={countryCode}
                keyboardType={'number-pad'}
                maxLength={MAX_LENGTH}
                returnKeyType={'done'}
                descriptiveText='You’ll receive an OTP for verification'
                isError={errorMsgForMobile}
                errorText={errorMsgForMobile}
                value={mobile}
                onChangeText={handleTextChange}
                onSubmitEditing={() => {
                }}
              />
              <View style={styles.NextButtonContainer}>
                <Button
                  title='NEXT'
                  type='solid'
                  raised={true}
                  buttonStyle={styles.NextButton}
                  titleStyle={styles.NextText}
                  onPress={onSubmit}
                  disabled={!mobile || isLoading}
                  loading={isLoading}
                />
              </View>
            </View>
            <View style={styles.BottomNavigationContainer}>
              <CustomTouchableOpacity
                style={styles.EmailUserNameNavigation}
                onPress={() => props.navigation.navigate('PokerSchoolGuestLoginCredentials')}>
                <Text style={styles.EmailUserNameText}>Login using email/username</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.NeedHelpContactNavigation} onPress={goToContactUs}>
                <Text style={styles.NeedHelpText}>Need Help?</Text>
                <Text style={styles.ContactUsText}>Contact Us</Text>
              </CustomTouchableOpacity>
              <View style={styles.RegisterNavigation}>
                <CustomTouchableOpacity hitSlop={styles.RegisterHitSlop}
                  onPress={() => props.navigation.navigate('PokerSchoolGuestRegister')}>
                  <Text style={styles.NotMemberText}>Not a member?</Text>
                  <Text style={styles.RegisterText}>Register</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
          <CustomImage resizeMode={'contain'}
            style={styles.TopLeftBGImage}
            source={images['poker-school-heart-image']} />
          <CustomImage resizeMode={'contain'}
            style={styles.BottomRightBGImage}
            source={images['poker-school-coin-card']} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
