import React, { useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity, Icon, IconHeader, LoadProgress, OtpModal, ScreenHeader, Switch, Tooltip } from '@components'
import { APP_REVIEW_MODULES, AppReview, Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS, Device } from '@utils'
import { REVIEW_POKER_SEGMENT } from '@constants'
import { useTheme } from '@theme'
import { getImage, SVGS } from '@assets'
import { useStores } from '@models'
import { TooltipRef } from '../../components/tooltip/tooltip.props.tsx'

import { makeStyles } from './drawer-account-security.styles'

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
  const tooltipRef = useRef<TooltipRef>(null)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { personalInformation } = store.UserStore
  const { isOTPDialogOpen } = store.OtpStore
  const { twoStepStatus, otpError } = store.TwoFactorVerificationStore
  const { passwordStatus } = store.ChangePasswordStore
  const { hasUserEnrolledForBiometrics, isBiometricsEnabled } = store.BiometricsStore
  const userConfigSegment = store.AppConfigStore.userConfigSegment

  const [isLoadingTwoStepStatus, setIsLoadingTwoStepStatus] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    ;(async (): Promise<void> => {
      setIsLoadingTwoStepStatus(true)
      await store.ChangePasswordStore.getPasswordStatus()
      await store.UserStore.getProfileDetails(screenId, ['personal_info'])
      await store.TwoFactorVerificationStore.getTwoStepVerificationStatus()
      setIsLoadingTwoStepStatus(false)
    })()
  }, [store.ChangePasswordStore, store.TwoFactorVerificationStore, store.UserStore])

  const onToggleSwitchHandler = async (): Promise<void> => {
    setIsLoading(true)
    const payload = { send_for: '2fa' }
    await store.OtpStore.requestOtp(screenId, payload)
    setIsLoading(false)
  }

  const onToggleBiometrics = async (value: boolean): Promise<void> => {
    const biometricsResponse: BIOMETRICS_RESPONSE = await Biometrics.checkBiometrics()
    if (biometricsResponse.available) {
      if (biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS) {
        store.BiometricsStore.toggleBiometrics(value, true)
      }
    } else {
      Alert.alert('Authentication Failed', 'Your device does not support biometrics')
    }
  }

  const onOtpSubmitHandler = async (otp: string): Promise<void> => {
    setIsLoading(true)
    const payload = {
      otp,
      status: twoStepStatus !== 2
    }
    otp &&
      (await store.TwoFactorVerificationStore.updateTwoStepVerificationStatus(screenId, payload, () => {
        store.OtpStore.toggleOTPDialog(screenId, false)
      }))
    setIsLoading(false)
  }

  const onResendHandler = (): void => {
    const payload = { send_for: '2fa' }
    store.OtpStore.requestOtp(screenId, payload)
  }

  const onCloseHandler = (): void => {
    store.OtpStore.toggleOTPDialog(screenId, false)
  }

  const onDeleteAccountPress = useRef((): void => {
    tooltipRef.current?.toggleTooltip()
    navigation.navigate('DeleteAccount')
  }).current

  const Popover = useMemo(() => (
    <View style={styles.DropDownContentContainer}>
      <CustomTouchableOpacity style={styles.DropDownItem} onPress={onDeleteAccountPress}>
        <Icon style={styles.IconStyle} name={'more-about'} size={16} />
        <CustomFastText style={styles.DropDownText}>{'Delete Account'}</CustomFastText>
      </CustomTouchableOpacity>
    </View>
  ), [onDeleteAccountPress, styles.DropDownContentContainer, styles.DropDownItem, styles.DropDownText, styles.IconStyle])

  const RightComponent = useMemo(() => {
    if (Device.isIOS || Device.isFree || Device.isSchool) {
      return (
        <View style={styles.HeaderRightComponentContainer}>
          <Tooltip
            skipAndroidStatusBar={true}
            ref={tooltipRef}
            containerStyle={styles.DropDownContainer}
            backgroundColor={colors.inverseWhiteBlackColor}
            overlayColor={colors.palette.transparent}
            popover={Popover}
            height={60}
            width={160}
          >
            <IconHeader icon="header-more" color={colors.palette.white} size={24} style={[styles.TableRoundButton, styles.IconMore]} />
          </Tooltip>
        </View>
      )
    }
    return undefined
  }, [Popover, colors.inverseWhiteBlackColor, colors.palette.transparent, colors.palette.white, styles.DropDownContainer, styles.HeaderRightComponentContainer, styles.IconMore, styles.TableRoundButton])

  useEffect(() => {
    if (userConfigSegment === REVIEW_POKER_SEGMENT) {
      AppReview.reviewApp(APP_REVIEW_MODULES.ACCOUNT_SECURITY)
    }
  }, [userConfigSegment])

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'Account Security'} rightComponent={RightComponent} />
      {isLoading ? <LoadProgress visible={true} containerStyle={styles.Loader} /> : null}
      {isLoadingTwoStepStatus
        ? (
          <LoadProgress visible={true} containerStyle={styles.TwoStepLoader} />
        )
        : (
          <View style={styles.CardContainer}>
            {passwordStatus
              ? (
                <CustomTouchableOpacity onPress={() => navigation.navigate('DrawerChangePassword')}>
                  <CustomShadowedView style={[styles.PasswordCard, styles.Card]}>
                    <View style={styles.ContentsPassword}>
                      <CustomImage source={getImage('image_password')} style={styles.ImagePassword} />
                      <CustomFastText style={styles.TextPassword}>Change Password</CustomFastText>
                    </View>
                    <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
                  </CustomShadowedView>
                </CustomTouchableOpacity>
              )
              : null}
            <CustomTouchableOpacity onPress={onToggleSwitchHandler}>
              <CustomShadowedView style={styles.Card} >
                <View style={styles.ContentsPassword}>
                  <SVGS.TwoFAIcon />
                  <CustomFastText style={styles.TextPassword}>Two Factor Authentication</CustomFastText>
                </View>
                <Switch disabled={true} value={twoStepStatus === 2} />
              </CustomShadowedView>
            </CustomTouchableOpacity>
            {isBiometricsEnabled
              ? (
                <CustomTouchableOpacity onPress={() => onToggleBiometrics(!hasUserEnrolledForBiometrics)}>
                  <CustomShadowedView style={styles.Card} >
                    <View style={styles.ContentsPassword}>
                      <CustomImage source={getImage('image_biometric')} style={styles.ImagePassword} />
                      <CustomFastText style={styles.TextPassword}>Biometric Authentication</CustomFastText>
                    </View>
                    <Switch disabled={true} value={hasUserEnrolledForBiometrics} />
                  </CustomShadowedView>
                </CustomTouchableOpacity>
              )
              : null}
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
