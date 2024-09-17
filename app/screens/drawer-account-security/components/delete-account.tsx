import { config } from '@config'
import { useNavigation } from '@react-navigation/native'
import React, { useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomFastText, CustomText, CustomTouchableOpacity, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { Device } from '@utils'

import { makeStyles } from './delete-account.styles.ts'

export const ScreenId = 'DeleteAccount'

export const DeleteAccount = observer(() => {

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLoading, setLoading] = useState(false)
  const { isSubmittingOTP } = store.DeleteAccountStore
  const { isOTPDialogOpen, otpError } = store.OtpStore

  const { sendingOTP } = store.OtpStore
  const { personalInformation } = store.UserStore

  const otpRequest = async (): Promise<void> => {
    setLoading(true)
    !sendingOTP && await store.OtpStore.deleteAccountOtp(ScreenId)
    setLoading(false)
  }

  const onSubmit = (): void => {
    otpRequest()
  }

  const onOTPSubmit = async (otp: string): Promise<void> => {
    const payload = { otp: otp }
    await store.DeleteAccountStore.deleteAccountUser(ScreenId, payload)
  }

  const navigateTo = (): void => {
    navigation.navigate('BrowserView', {
      headerTitle: 'Terms & Conditions',
      uri: Device.isFull ? config.TERMS_OF_USE : config.TERMS_OF_USE_FREE,
      title: 'Terms and Conditions'
    })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Delete Account'} />
      <CardView style={styles.CardView}>
        <CustomTouchableOpacity onPress={onSubmit} disabled={false} style={styles.Button}>
          <CustomFastText style={styles.ButtonText}>GET OTP & DELETE ACCOUNT</CustomFastText>
        </CustomTouchableOpacity>
        <CustomText style={styles.FooterText}>
          {'By clicking delete account, I agree to'}
          <CustomText
            style={styles.TermsText}
            onPress={navigateTo}
            suppressHighlighting={true}
          >
            {' '}
            PokerBaazi’s Terms & Conditions{' '}
          </CustomText>
          of Responsible Gaming
        </CustomText>
      </CardView>
      <OtpModal
        enabled={isOTPDialogOpen[ScreenId]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={() => store.OtpStore.toggleOTPDialog(ScreenId, false)}
        isIncorrectOtp={otpError}
        isLoading={isSubmittingOTP}
      />
      {isLoading ? <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} /> : null}
    </View>
  )
})
