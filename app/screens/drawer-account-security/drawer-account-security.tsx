import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Switch, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { Icon, useTheme } from '@theme'
import {
  CardView,
  CustomImage,
  CustomTouchableOpacity,
  IconHeader,
  LoadProgress,
  OtpModal,
  ScreenHeader,
  Tooltip,
} from '@components'
import { makeStyles } from './drawer-account-security.styles'
import TwoFAIcon from './assets/two-fa.svg'

import { images } from '@utils'

import { useStores } from '@models'
import { Device } from '@baazi-games/rn-utils-device'

const screenId = 'DrawerAccountSecurity'

export interface DrawerAccountSecurityProps {
  route?: {
    params?: {
      passwordStatus: number
    }
  }
}

export const DrawerAccountSecurity: React.FunctionComponent<DrawerAccountSecurityProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()
  const tooltipRef = useRef(null)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { personalInformation } = store.UserStore
  const { isOTPDialogOpen } = store.OtpStore
  const { twoStepStatus, otpError } = store.TwoFactorVerificationStore
  const { passwordStatus } = store.ChangePasswordStore

  const [isLoadingTwoStepStatus, setIsLoadingTwoStepStatus] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    (async () => {
      setIsLoadingTwoStepStatus(true)
      await store.UserStore.getProfileDetails(screenId, ['personal_info'])
      await store.TwoFactorVerificationStore.getTwoStepVerificationStatus()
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
      otp,
      'status': twoStepStatus !== 2
    }
    otp && await store.TwoFactorVerificationStore.updateTwoStepVerificationStatus(screenId, payload, () => {
      store.OtpStore.toggleOTPDialog(screenId, false)
    })
    setIsLoading(false)
  }

  const onResendHandler = () => {
    const payload = { 'send_for': '2fa' }
    store.OtpStore.requestOtp(screenId, payload)
  }

  const onCloseHandler = () => {
    store.OtpStore.toggleOTPDialog(screenId, false)
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      <CustomTouchableOpacity style={styles.DropDownItem}
        onPress={() => {
          navigation.navigate('SelfExclusion', { deleteAccount: true })
          tooltipRef.current.toggleTooltip()
        }}
      >
        <Icon style={styles.IconStyle} name={'more-about'} size={16} />
        <Text style={styles.DropDownText}>{'Delete Account'}</Text>
      </CustomTouchableOpacity>
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.inverseWhiteBlackColor}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={60}
        width={160}
      >
        <IconHeader icon="header-more" color={colors.palette.white} size={24} style={[styles.TableRoundButton, styles.IconMore]}/>
      </Tooltip>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'Account Security'} rightComponent={Device.isIOS ? getRightComponent() : null} />
      {isLoading ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      {isLoadingTwoStepStatus
        ? (<View style={styles.TwoStepLoader}><LoadProgress visible={true} /></View>)
        : (
            <View style={styles.CardContainer}>
              {passwordStatus
                ? <CardView
                    isTouchable={true}
                    style={[styles.PasswordCard, styles.Card]}
                    onPress={() => navigation.navigate('DrawerChangePassword')}
                  >
                    <View style={styles.ContentsPassword}>
                      <CustomImage source={images['image_password']} height={24} width={24}/>
                      <Text style={styles.TextPassword}>Change Password</Text>
                    </View>
                    <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
                  </CardView>
                : null
              }
              <CardView style={styles.Card} isTouchable={true}>
                <View style={styles.ContentsPassword}>
                  <TwoFAIcon />
                  <Text style={styles.TextPassword}>Two Factor Authentication</Text>
                </View>
                <Switch onValueChange={onToggleSwitchHandler} value={twoStepStatus === 2} />
              </CardView>
            </View>
          )}
      <OtpModal
        enabled={isOTPDialogOpen[screenId]}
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
