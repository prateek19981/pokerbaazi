import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'

import { BetterInput, CardView, CustomSafeAreaView, LoadProgress, ScreenHeader, Button, CustomTouchableOpacity, CustomText } from '@components'
import { countryCode, Device, validate } from '@utils'
import { config } from '@config'
import { useStores } from '@models'

import { useActivateLegacyUserHook } from '../guest-screens/guest-activate-legacy-user/guest-activate-legacy-user-hook'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'

import { styles } from './poker-school-guest-activate-legacy-user.styles'

const MAX_LENGTH = 10

export interface PokerSchoolActivateLegacyUserProps {
  navigation: any,
  route: {
    params: {
      activateCreds: ActivateLegacy
    }
  }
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

export const PokerSchoolGuestActivateLegacyUser: React.FunctionComponent<PokerSchoolActivateLegacyUserProps> = ({ route, navigation }) => {
  const store = useStores()

  const { activateCreds } = route.params
  const {
    isLoading,
    loadingInit,
    submitDetails,
    initActivateLegacyUser,
    userInfo,
  } = useActivateLegacyUserHook(activateCreds)
  const [mobile, setMobile] = useState<string>('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')

  useEffect(() => {
    // initializing activate legacy user transaction
    initActivateLegacyUser(activateCreds)
  }, [activateCreds])

  useEffect(() => {
    // Populating mobile number input with, legacy user's mobile number
    if (userInfo?.phno?.number) {
      setMobile(String(userInfo.phno.number))
    }
  }, [userInfo])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(signInConstraints, { mobile })
    if (error && error.mobile) {
      error.mobile && setErrorMsgForMobile(error.mobile[0])
    } else {
      store.OtpStore.startListeningForOTP()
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
    navigation.navigate('BrowserView', {
      uri: config.SUPPORT,
      title: 'Contact Us',
    })
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Welcome Back! One more detail'} />
      {
        loadingInit
          ? (
            <View style={styles.AbsoluteCenter}>
              <LoadProgress visible={true} />
            </View>
            )
          : (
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
                      title='NEXT'
                      type='solid'
                      raised={true}
                      buttonStyle={styles.NextButtonContainer}
                      titleStyle={styles.NextText}
                      onPress={onSubmit}
                      disabled={!mobile || isLoading}
                      loading={isLoading}
                    />
                  </View>
                </CardView>
                <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={goToContactUs}>
                  <CustomText style={styles.ContactTextOne}>Need Help?</CustomText>
                  <CustomText style={styles.ContactTextTwo}>Contact Us</CustomText>
                </CustomTouchableOpacity>
              </ScrollView>
            </KeyboardAvoidingView>)
      }
    </CustomSafeAreaView>
  )
}
