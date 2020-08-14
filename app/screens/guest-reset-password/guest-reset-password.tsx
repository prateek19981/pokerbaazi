import * as React from 'react'
import { Alert, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { colors } from '../../../app/theme'
import { styles } from './guest-reset-password.styles'
import { Device } from '../../utils'

import ResendMail from './assets/resend-mail.svg'
import MailBox from './assets/mail-box.svg'
import { ScreenHeader } from '../../components'

export interface LoginForgotPasswordScreenProps {
}

const BUTTON_ACTIVE_OPACITY = 0.6

export const GuestResetPassword: React.FunctionComponent<LoginForgotPasswordScreenProps> = () => {
  const handleResendEmail = () => Alert.alert('Under Development')

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Reset password'} />
      <ResendMail style={styles.ResendMailIcon}/>
      <Text style={styles.ResendLinkText}>A link to reset password has been sent to</Text>
      <Text style={styles.EmailText}>pokerplayer.pb@gmail.com</Text>
      <Text style={styles.GreyTextFirst}>
        Didn't receive reset link?
      </Text>
      <TouchableOpacity
        style={styles.ResendMailTouchable}
        activeOpacity={BUTTON_ACTIVE_OPACITY}
        onPress={handleResendEmail}
      >
        <Text style={styles.ResendBlueText}>Resend Email</Text>
      </TouchableOpacity>
      <View style={styles.BottomContactContainer}>
        <View style={styles.BottomContactView}>
          <MailBox style={styles.MailIcon}/>
          <View>
            <Text style={styles.GreyTextSecond}>
              (Can't find the mail ? Check your spam folder.
            </Text>
            <View style={styles.ContactUsContainer}>
              <Text style={styles.GreyText}>Still no email?)</Text>
              <TouchableOpacity activeOpacity={BUTTON_ACTIVE_OPACITY} onPress={() => console.warn('handleContactUs')}>
                <Text style={styles.BlueText}>Contact us</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}
