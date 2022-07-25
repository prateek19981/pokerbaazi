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

  const rootStore = useStores()
  const { getTableLimitData } = rootStore.ResponsibleGamingStore.TableLimitStore
  const { getPokerBreakData, selfExclusionDate, deleteAccount } = rootStore.ResponsibleGamingStore.PokerBreakStore
  const { showDialog } = rootStore.ToasterStore
  const { isOTPDialogOpen, otpError } = rootStore.OtpStore
  const { personalInformation } = rootStore.UserStore
  const { sendingOTP } = rootStore.OtpStore

  const dateFormatToSave = (date) => formatDate(date, DATE_FORMAT.YYYY_MM_DD)

  useEffect(() => {
    getTableLimitData(screenId)
    getPokerBreakData(screenId)
  }, [])

  const openResponsibleGamingModal = () => {
    showDialog({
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
              onPress: () => rootStore.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData(selfExclusionScreenId, dateFormatToSave(selfExclusionDate), otp)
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
        rootStore.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData(selfExclusionScreenId, dateFormatToSave(selfExclusionDate), otp)
      }
    }
  }

  const otpRequest = () => {
    let sentTo
    personalInformation.email ? sentTo = 'both' : sentTo = 'mobile'
    const payload = { 'send_for': 'poker-break', 'send_to': sentTo }
    !sendingOTP && rootStore.OtpStore.requestOtp(selfExclusionScreenId, payload)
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
        onClose={() => rootStore.OtpStore.toggleOTPDialog(selfExclusionScreenId, false)}
        isIncorrectOtp={otpError}
      />
    </View>
  )
})
