import * as React from 'react'
import {Alert, Platform, StatusBar, Text, TouchableOpacity, View} from 'react-native'
import styles from './login-reset-password-styles'
import ResendMail from './assets/resend-mail.svg'
import MailBox from './assets/mail-box.svg'
import {Color} from '../../../utils/colors'
import {SafeAreaView} from 'react-native-safe-area-context'

export interface LoginForgotPasswordScreenProps {
}

const buttonActiveOpacity = 0.6

export const LoginResetPassword: React.FunctionComponent<LoginForgotPasswordScreenProps> = (props) => {
  const handleResendEmail = () => Alert.alert('Under Development')

  return (
    <SafeAreaView style={styles.Root} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04}/>
      <ResendMail style={styles.ResendMailIcon}/>
      <Text style={styles.ResendLinkText}>A link to reset password has been sent to</Text>
      <Text style={styles.EmailText}>pokerplayer.pb@gmail.com</Text>
      <Text style={styles.GreyTextFirst}>
        Didn't receive reset link?
      </Text>
      <TouchableOpacity
        style={styles.ResendMailTouchable}
        activeOpacity={buttonActiveOpacity}
        onPress={handleResendEmail}
      >
        <Text style={styles.ResendBlueText}>Resend Email</Text>
      </TouchableOpacity>
      <View style={{flex: 1, justifyContent: 'flex-end'}}>
        <View style={styles.BottomContactView}>
          <MailBox style={styles.MailIcon}/>
          <View>
            <Text style={styles.GreyTextSecond}>
              (Can't find the mail ? Check your spam folder.
            </Text>
            <View style={styles.contactUsContainer}>
              <Text style={styles.GreyText}>Still no email?)</Text>
              <TouchableOpacity activeOpacity={buttonActiveOpacity} onPress={() => console.warn('handleContactUs')}>
                <Text style={styles.BlueText}>Contact us</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}
