import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Switch, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { colors, Icon } from '@theme'
import { CardView, LoadProgress, OtpModal, ScreenHeader, CustomImage } from '@components'
import { styles } from './drawer-account-security.styles'
import TwoFAIcon from './assets/two-fa.svg'

import { images } from '@utils'

import { useStores } from '@models'

const screenId = 'DrawerAccountSecurity'

export interface DrawerAccountSecurityProps {
  route?: {
    params?: {
      passwordStatus: number
    }
  }
}

export const DrawerAccountSecurity: React.FunctionComponent<DrawerAccountSecurityProps> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const store = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  const { personalInformation } = store.UserStore
  const { isOTPDialogOpen } = store.OtpStore
  const { twoStepStatus, otpError } = store.TwoFactorVerificationStore
  const { passwordStatus } = store.ChangePasswordStore

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoadingTwoStepStatus, setIsLoadingTwoStepStatus] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (isOTPDialogOpen[screenId]) {
      setIsDialogOpen(isOTPDialogOpen[screenId])
    }
  }, [isOTPDialogOpen[screenId]])

  useEffect(() => {
    (async () => {
      setIsLoadingTwoStepStatus(true)
      await store.UserStore.getProfileDetails(screenId, ['personal_info'])
      await store.TwoFactorVerificationStore.getTwoStepVerificationStatus(screenId)
      setIsLoadingTwoStepStatus(false)
    })()
  }, [])

  const onToggleSwitchHandler = async () => {
    setIsLoading(true)
    const payload = { 'send_for': '2fa' }
    await store.OtpStore.requestOtp(screenId, payload)
    setIsLoading(false)
  }

  const onOtpSubmitHandler = async (otp) => {
    setIsLoading(true)
    const payload = {
      'otp': otp,
      'status': twoStepStatus !== 2
    }
    otp && await store.TwoFactorVerificationStore.updateTwoStepVerificationStatus(screenId, payload, () => {
      store.OtpStore.toggleOTPDialog(screenId, false)
      setIsDialogOpen(false)
    })
    setIsLoading(false)
  }

  const onResendHandler = () => {
    const payload = { 'send_for': '2fa' }
    store.OtpStore.requestOtp(screenId, payload)
  }

  const onCloseHandler = () => {
    store.OtpStore.toggleOTPDialog(screenId, false)
    setIsDialogOpen(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'Account Security'} />
      {isLoading ? (<View style={[styles.Loader, { zIndex: 13 }]}><LoadProgress visible={true} /></View>) : null}
      {isLoadingTwoStepStatus ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : (<View style={styles.CardContainer}>
          {passwordStatus ? <CardView
            isTouchable={true}
            style={[styles.PasswordCard, styles.Card]}
            onPress={() => navigation.navigate('DrawerChangePassword')}
          >
            <View style={styles.ContentsPassword}>
              <CustomImage source={images['image_password']} height={24} width={24}/>
              <Text style={styles.TextPassword}>Change Password</Text>
            </View>
            <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
          </CardView> : null}
          <CardView style={styles.Card} isTouchable={true}>
            <View style={styles.ContentsPassword}>
              <TwoFAIcon />
              <Text style={styles.TextPassword}>Two Factor Authentication</Text>
            </View>
            <Switch onValueChange={onToggleSwitchHandler} value={twoStepStatus === 2} />
          </CardView>
        </View>)}
      <OtpModal
        enabled={isDialogOpen}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOtpSubmitHandler}
        onResend={onResendHandler}
        onClose={onCloseHandler}
        isIncorrectOtp={otpError}
      />
    </View>
  )
})
