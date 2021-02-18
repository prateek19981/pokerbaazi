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
import Facebook from './assets/facebook-logo.svg'
import Google from './assets/google-logo.svg'

import { SafeAreaView } from 'react-native-safe-area-context'

import { styles } from './guest-login-mobile-number.styles'
import { countryCode, Device, validate } from '@utils'
import { Button } from 'react-native-elements'
import { BetterInput, CardView, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useLoginMobile } from './guest-login-mobile-number-hook'
import { GuestLoginProvider } from '../guest-login-providers/guest-login-provider'

const BUTTON_ACTIVE_OPACITY = 0.6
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

  const store = useStores()
  const { isLoading, submitDetails } = useLoginMobile()
  const authDetails = store.AuthDetails
  const [mobile, setMobile] = useState('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')

  // TODO: Need to prefill last login mobile number
  // useEffect(() => {
  //   (async () => {
  //     const username = await authDetails.getLastUsername()
  //     setEmailMobileUsername(username || '')
  //   })()
  //   return () => {
  //   }
  // }, [authDetails])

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
    props.navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Login'}/>
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.CardWrapper}>
            {(!Device.isRelease || !Device.isIOS) &&
            <View>
              <GuestLoginProvider />
              <Text style={styles.OptionDivider}>or</Text>
            </View>
            }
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
            style={styles.LoginWithPhoneView}
            onPress={() => props.navigation.navigate('GuestLoginCredentials')}
          >
            <Text style={styles.LoginText}>Login using email/username</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.ContactTextContainer}
            onPress={goToContactUs}
          >
            <Text style={styles.ContactTextOne}>Need Help?</Text>
            <Text style={styles.ContactTextTwo}>Contact Us</Text>
          </TouchableOpacity>
          <View style={styles.RegisterContainer}>
            <TouchableOpacity
              hitSlop={styles.RegisterBtnHitSlop}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              onPress={() => props.navigation.navigate('GuestRegister')}
            >
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
