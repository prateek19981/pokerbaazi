import { observer } from 'mobx-react-lite'
import React from 'react'

import {
  CustomButton,
  CustomImage,
  CustomLottieView,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ReKycTimer
} from '@components'

import { colors } from '@theme'

import { makeStyles } from './re-kyc-nudge.style'
import { getImage, Lotties } from '@assets'
import { useStores } from '@models'
import { RE_KYC_STATUS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const ReKycNudge = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { reKycDate } = store.AppStateStore
  const { updateIsReKycModalOpen, reKycStatus } = store.UserStore
  if (!reKycStatus) return
  const moreThan10Days = reKycStatus === RE_KYC_STATUS.GRACE
  const reKycExpired = reKycStatus === RE_KYC_STATUS.EXPIRED
  const imageSource = moreThan10Days ? 'image_orange_warning' : 'image_red_warning'
  const styles = makeStyles(moreThan10Days)
  const getHeaderText = (status: string): string => {
    switch (status) {
      case RE_KYC_STATUS.GRACE:
        return 'KYC Expiring Soon'
      case RE_KYC_STATUS.CRITICAL:
        return 'KYC About to Expire'
      case RE_KYC_STATUS.URGENT:
        return 'KYC Expires Today'
      case RE_KYC_STATUS.EXPIRED:
        return 'KYC Expired'
    }
    return ''
  }

  const SubHeader: React.FC = () => {
    if (reKycExpired) return <CustomText style={styles.ExpiredText}>{'Update now to restore access'}</CustomText>
    else
      return (
        <CustomView style={styles.TimerContainer}>
          <ReKycTimer expiryDate={reKycDate} textStyle={styles.Time} />
          <CustomText style={styles.Time}>{' left'}</CustomText>
        </CustomView>
      )
  }

  return (
    <CustomShadowedView style={styles.NudgeContainer}>
      <CustomView style={styles.RightContainer}>
        {reKycExpired
          ? (
            <CustomLottieView style={styles.Image} source={Lotties.CircleIconAlert} autoPlay={true} loop={true} />
          )
          : (
            <CustomImage source={getImage(imageSource)} style={styles.Image} />
          )}
        <CustomView>
          <CustomView style={styles.RightContainer}>
            <CustomText style={styles.Text}>{getHeaderText(reKycStatus)}</CustomText>
          </CustomView>
          <CustomView style={styles.row}>
            <SubHeader />
            <CustomTouchableOpacity
              style={styles.InfoIcon}
              onPress={() => {
                updateIsReKycModalOpen(true)
              }}
            >
              <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
            </CustomTouchableOpacity>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomButton
        title={'Update'}
        containerStyle={styles.ButtonContainer}
        titleStyle={styles.ButtonTitle}
        onPress={() => {
          trackEventCleverTap(TRACK_EVENTS.KYC_REKYC_UPDATE_CLICKED, store?.AuthStore, {
            source: store.NavigationState.currentRouteName
          })
          navigation.navigate('DrawerKycWrapper')
        }}
      />
    </CustomShadowedView>
  )
})
