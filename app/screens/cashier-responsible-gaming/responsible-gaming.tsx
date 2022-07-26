import React, { useEffect } from 'react'
import { View, Alert } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, OtpModal, ScreenHeader } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { ResponsibleGamingTopNavigator } from '../../navigation/responsible-gaming-navigator'
import { makeStyles } from './responsible-gaming.styles'
import { DATE_FORMAT, formatDate } from '@utils'

const screenId = 'ResponsibleGaming'
const selfExclusionScreenId = 'SelfExclusion'

export interface ResponsibleGamingProps {}

export const ResponsibleGaming: React.FunctionComponent<ResponsibleGamingProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { selfExclusionDate, deleteAccount } = store.ResponsibleGamingStore.PokerBreakStore
  const { isOTPDialogOpen, otpError } = store.OtpStore
  const { personalInformation } = store.UserStore
  const { sendingOTP } = store.OtpStore

  const dateFormatToSave = (date) => formatDate(date, DATE_FORMAT.YYYY_MM_DD)

  useEffect(() => {
    store.ResponsibleGamingStore.TableLimitStore.getTableLimitData(screenId)
    store.ResponsibleGamingStore.PokerBreakStore.getPokerBreakData()
  }, [])

  const openResponsibleGamingModal = () => {
    store.ToasterStore.showDialog({
      id: screenId,
      status: DIALOG_STATE.FAILURE,
      header: 'accountApi.responsibleGamingInfoHeader',
      message: 'accountApi.responsibleGamingInfoMessage',
    })
  }

  const onOTPSubmit = (otp) => {
    if (otp) {
      if (deleteAccount) {
        Alert.alert(
          "Hold on!",
          "Are you sure you want to delete your account?", [
            {
              text: "YES",
              style: "destructive",
              onPress: () => store.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData(selfExclusionScreenId, dateFormatToSave(selfExclusionDate), otp)
            },
            {
              text: "Cancel",
              onPress: () => null,
              style: "cancel"
            }
          ]
        )
      }
      else {
        store.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData(selfExclusionScreenId, dateFormatToSave(selfExclusionDate), otp)
      }
    }
  }

  const otpRequest = () => {
    let sentTo
    personalInformation.email ? sentTo = 'both' : sentTo = 'mobile'
    const payload = { 'send_for': 'poker-break', 'send_to': sentTo }
    !sendingOTP && store.OtpStore.requestOtp(selfExclusionScreenId, payload)
  }

  return (
    <View style={styles.Flex}>
      <ScreenHeader
        title={'Responsible Gaming'}
        rightComponent={
          <CustomTouchableOpacity onPress={openResponsibleGamingModal}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </CustomTouchableOpacity>
        }
      />
      <ResponsibleGamingTopNavigator/>
      <OtpModal
        enabled={isOTPDialogOpen[selfExclusionScreenId]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={() => store.OtpStore.toggleOTPDialog(selfExclusionScreenId, false)}
        isIncorrectOtp={otpError}
      />
    </View>
  )
})
