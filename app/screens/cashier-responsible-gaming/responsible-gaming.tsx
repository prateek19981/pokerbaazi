import React, { useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, OtpModal, ScreenHeader } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { ResponsibleGamingTopNavigator } from '../../navigation/responsible-gaming-navigator'
import { makeStyles } from './responsible-gaming.styles'
import { selfExclusionScreenId } from './components/self-exclusion/self-exclusion'
import { trackEventCleverTap, TRACK_EVENTS } from '@utils'

const screenId = 'ResponsibleGaming'

export interface ResponsibleGamingProps {}

export const ResponsibleGaming: React.FunctionComponent<ResponsibleGamingProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { isPokerBreakRequestInProgress } = store.ResponsibleGamingStore.PokerBreakStore
  const { isOTPDialogOpen, otpError } = store.OtpStore
  const { personalInformation } = store.UserStore
  const { sendingOTP } = store.OtpStore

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
        onOTPSubmit={(otp) => {
          trackEventCleverTap(TRACK_EVENTS.POKER_BREAK, store.AuthStore, {
            active: true
          })
          store.ResponsibleGamingStore.PokerBreakStore.onOTPSubmit(otp)
        }
        }
        onResend={otpRequest}
        onClose={() => store.OtpStore.toggleOTPDialog(selfExclusionScreenId, false)}
        isIncorrectOtp={otpError}
        isLoading={isPokerBreakRequestInProgress}
      />
    </View>
  )
})
