import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import {
  CustomImage,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  IconHeader,
  LoadProgress,
  OtpModal,
  ScreenHeader,
  Switch,
  Tooltip,
} from '@components'
import { useTheme } from '@theme'
import { APP_REVIEW_MODULES, AppReview, Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS, Device, images } from '@utils'
import { useStores } from '@models'

import TwoFAIcon from './assets/two-fa.svg'

import { makeStyles } from './drawer-account-security.styles'
import { REVIEW_POKER_SEGMENT } from '@constants'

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
  const { hasUserEnrolledForBiometrics, isBiometricsEnabled } = store.BiometricsStore
  const { segmentKey } = store.AppConfigStore.userCurrentSegment

  const [isLoadingTwoStepStatus, setIsLoadingTwoStepStatus] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    (async () => {
      setIsLoadingTwoStepStatus(true)
      await store.ChangePasswordStore.getPasswordStatus()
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

  const onToggleBiometrics = async (value: boolean) => {
    const biometricsResponse: BIOMETRICS_RESPONSE = await Biometrics.checkBiometrics()
    if (biometricsResponse.available) {
      if (biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS) {
        store.BiometricsStore.toggleBiometrics(value, true)
      }
    } else {
      Alert.alert(
        "Authentication Failed",
        "Your device does not support biometrics"
      )
    }
  }

  const onOtpSubmitHandler = async (otp: string) => {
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

  const handleOnPress = async () => {
    await tooltipRef.current.toggleTooltip()
    navigation.navigate('SelfExclusion', { deleteAccount: true })
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      <CustomTouchableOpacity style={styles.DropDownItem} onPress={handleOnPress}>
        <Icon style={styles.IconStyle} name={'more-about'} size={16} />
        <CustomText style={styles.DropDownText}>{'Delete Account'}</CustomText>
      </CustomTouchableOpacity>
    </View>
  )

  const getRightComponent = () => {
    if (Device.isIOS || Device.isFree || Device.isSchool) {
      return (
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
            <IconHeader icon="header-more" color={colors.palette.white} size={24} style={[styles.TableRoundButton, styles.IconMore]} />
          </Tooltip>
        </View>
      )
    }
    return null
  }

  useEffect(() => {
    if (segmentKey === REVIEW_POKER_SEGMENT) {
      AppReview.reviewApp(APP_REVIEW_MODULES.ACCOUNT_SECURITY)
    }
  }, [segmentKey])

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'Account Security'} rightComponent={getRightComponent()} />
      {isLoading ? (<LoadProgress visible={true} containerStyle={styles.Loader}/>) : null}
      {isLoadingTwoStepStatus
        ? (<LoadProgress visible={true} containerStyle={styles.TwoStepLoader}/>)
        : (
            <View style={styles.CardContainer}>
              {passwordStatus
                ? <CustomShadowedView>
                    <CustomTouchableOpacity
                      style={[styles.PasswordCard, styles.Card]}
                      onPress={() => navigation.navigate('DrawerChangePassword')}
                    >
                      <View style={styles.ContentsPassword}>
                        <CustomImage source={images['image_password']} height={24} width={24}/>
                        <CustomText style={styles.TextPassword}>Change Password</CustomText>
                      </View>
                      <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
                    </CustomTouchableOpacity>
                  </CustomShadowedView>
                : null
              }
              <CustomShadowedView>
                <CustomTouchableOpacity style={styles.Card} onPress={onToggleSwitchHandler}>
                  <View style={styles.ContentsPassword}>
                    <TwoFAIcon />
                    <CustomText style={styles.TextPassword}>Two Factor Authentication</CustomText>
                  </View>
                  <Switch disabled={true} value={twoStepStatus === 2} />
                </CustomTouchableOpacity>
              </CustomShadowedView>
              {isBiometricsEnabled
                ? <CustomShadowedView>
                    <CustomTouchableOpacity style={styles.Card} onPress={() => onToggleBiometrics(!hasUserEnrolledForBiometrics) }>
                      <View style={styles.ContentsPassword}>
                        <CustomImage source={images.image_biometric} height={24} width={24}/>
                        <CustomText style={styles.TextPassword}>Biometric Authentication</CustomText>
                      </View>
                      <Switch disabled={true} value={hasUserEnrolledForBiometrics} />
                    </CustomTouchableOpacity>
                  </CustomShadowedView>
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
