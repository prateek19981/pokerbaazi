import * as React from 'react'
import { useEffect, useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context'

import { styles } from './guest-activate-legacy-user.styles'
import { countryCode, Device, FlowType, MfaType, validate } from '@utils'
import { Button } from 'react-native-elements'
import { BetterInput, CardView, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useActivateLegacyUserHook } from './guest-activate-legacy-user-hook'
import { GuestLoginProvider } from '../guest-login-providers/guest-login-provider'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'

const BUTTON_ACTIVE_OPACITY = 0.6
const MAX_LENGTH = 10

export interface ActivateLegacyUserProps {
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
  }
}

export const GuestActivateLegacyUser: React.FunctionComponent<ActivateLegacyUserProps> = observer(({ route, navigation }) => {

  const store = useStores()
  const { activateCreds } = route.params
  const { isLoading, loadingInit, submitDetails, initActivateLegacyUser, userInfo } = useActivateLegacyUserHook(activateCreds)
  const authDetails = store.AuthDetails
  const [mobile, setMobile] = useState<string>('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')

  useEffect(() => {
    // initilizing activate legacy user transaction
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
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Welcome Back! One more detail'}/>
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
                  activeOpacity={BUTTON_ACTIVE_OPACITY}
                  style={styles.ContactTextContainer}
                  onPress={goToContactUs}
                >
                  <Text style={styles.ContactTextOne}>Need Help?</Text>
                  <Text style={styles.ContactTextTwo}>Contact Us</Text>
                </TouchableOpacity>
              </ScrollView>
            </KeyboardAvoidingView>)
      }
    </SafeAreaView>
  )
})
