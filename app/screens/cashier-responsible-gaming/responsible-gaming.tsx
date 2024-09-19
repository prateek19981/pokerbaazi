import React, { useCallback, useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, Icon, OtpModal, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { ResponsibleGamingTopNavigator } from '../../navigation/responsible-gaming-navigator'
import { makeStyles } from './responsible-gaming.styles'
import { selfExclusionScreenId } from './components/self-exclusion/self-exclusion'
import { useNavigation } from '@react-navigation/native'

const screenId = 'ResponsibleGaming'

export const ResponsibleGaming: React.FunctionComponent<any> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const { goBackRoute, tabName, goBackRouteParams } = route?.params || {}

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
      message: 'accountApi.responsibleGamingInfoMessage'
    })
  }

  const otpRequest = () => {
    let sentTo
    personalInformation.email ? (sentTo = 'both') : (sentTo = 'mobile')
    const payload = { send_for: 'poker-break', send_to: sentTo }
    !sendingOTP && store.OtpStore.requestOtp(selfExclusionScreenId, payload)
  }

  const onBackButtonPress = useCallback(() => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    }
    navigation.goBack()
  }, [goBackRoute, navigation])

  return (
    <View style={styles.Flex}>
      <ScreenHeader
        onBackButtonPress={onBackButtonPress}
        title={'Responsible Gaming'}
        rightComponent={
          <CustomTouchableOpacity onPress={openResponsibleGamingModal}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </CustomTouchableOpacity>
        }
      />
      <ResponsibleGamingTopNavigator tabName={tabName} prevRoute={goBackRoute} />
      <OtpModal
        enabled={isOTPDialogOpen[selfExclusionScreenId]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={(otp) => {
          store.ResponsibleGamingStore.PokerBreakStore.onOTPSubmit(otp)
        }}
        onResend={otpRequest}
        onClose={() => store.OtpStore.toggleOTPDialog(selfExclusionScreenId, false)}
        isIncorrectOtp={otpError}
        isLoading={isPokerBreakRequestInProgress}
      />
    </View>
  )
})
