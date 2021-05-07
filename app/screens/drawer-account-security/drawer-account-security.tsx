import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Switch, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { colors, Icon } from '@theme'
import { CardView, LoadProgress, OtpModal, ScreenHeader, useToaster } from '@components'
import { styles } from './drawer-account-security.styles'
import TwoFAIcon from './assets/two-fa.svg'
import { CustomImage } from '../../components/custom-image/custom-image'
import { images } from '@utils'

import { useStores } from '@models'

const ScreenID = 'DrawerAcccountSecurity'

export interface DrawerAccountSecurityProps {
  route?: {
    params?: {
      passwordStatus: number
    }
  }
}

export const DrawerAccountSecurity: React.FunctionComponent<DrawerAccountSecurityProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  const {
    personalInformation,
    getProfileDetails
  } = rootStore.UserStore

  const {
    requestOtp, toggleOTPDialog, isOTPDialogOpen
  } = rootStore.WithDrawStore

  const {
    getTwoStepVerificationStatus, updateTwoStepVerificationStatus, twoStepStatus, otpError
  } = rootStore.TwoStepStatusStore

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoadingTwoStepStatus, setIsLoadingTwoStepStatus] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const { passwordStatus } = props.route?.params

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserStore)
  useToaster(ScreenID, rootStore.TwoStepStatusStore)
  useToaster(ScreenID, rootStore.WithDrawStore)

  useEffect(() => {
    if (isOTPDialogOpen[ScreenID]) {
      setIsDialogOpen(isOTPDialogOpen[ScreenID])
    }
  }, [isOTPDialogOpen[ScreenID]])

  useEffect(() => {
    (async () => {
      setIsLoadingTwoStepStatus(true)
      await getProfileDetails(ScreenID, ['personal_info'])
      await getTwoStepVerificationStatus(ScreenID)
      setIsLoadingTwoStepStatus(false)
    })()
  }, [])

  const onToggleSwitchHandler = async (value) => {
    setIsLoading(true)
    await requestOtp(ScreenID)
    setIsLoading(false)
  }

  const onOtpSubmitHandler = async (otp) => {
    setIsLoading(true)
    const payload = {
      'otp': otp,
      'status': twoStepStatus !== 2
    }
    otp && await updateTwoStepVerificationStatus(ScreenID, payload, () => {
      toggleOTPDialog(ScreenID, false)
      setIsDialogOpen(false)
    })
    setIsLoading(false)
  }

  const onResendHandler = () => {
    requestOtp(ScreenID)
  }

  const onCloseHandler = () => {
    toggleOTPDialog(ScreenID, false)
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
