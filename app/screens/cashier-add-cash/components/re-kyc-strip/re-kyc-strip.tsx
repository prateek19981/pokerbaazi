import React from 'react'
import { getImage, Lotties } from '@assets'
import { CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Icon, ReKycTimer } from '@components'
import { RE_KYC_STATUS } from '@constants'
import { makeStyles } from './re-kyc-strip.style'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { RootStore } from '@models'
interface ReKycStripProps {
  reKycStatus: string
  reKycDate: string
  store: RootStore
}

export const ReKycStrip: React.FC<ReKycStripProps> = observer((props) => {
  const navigation = useNavigation()
  const { reKycStatus, reKycDate, store } = props
  const moreThan10Days = reKycStatus === RE_KYC_STATUS.GRACE
  const reKycExpired = reKycStatus === RE_KYC_STATUS.EXPIRED

  const styles = makeStyles(colors, moreThan10Days)
  const imageSource = moreThan10Days ? 'image_orange_warning' : 'image_red_warning'
  return (
    <CustomTouchableOpacity
      style={[styles.ReKycContainer, moreThan10Days && styles.OrangeBackground]}
      onPress={() => {
        trackEventCleverTap(TRACK_EVENTS.KYC_REKYC_UPDATE_CLICKED, store?.AuthStore, {
          source: store.NavigationState.currentRouteName
        })
        navigation.navigate('DrawerKycWrapper')
      }}
    >
      {reKycExpired
        ? (
          <CustomLottieView style={styles.WarningIcon} source={Lotties.CircleIconAlert} autoPlay={true} loop={true} />
        )
        : (
          <CustomImage source={getImage(imageSource)} style={styles.WarningIcon} />
        )}
      <CustomView style={styles.ReKycStrip}>
        <CustomText style={styles.ReKycHeading}>{reKycExpired ? 'KYC expired' : 'KYC expires in'}</CustomText>
        {reKycExpired
          ? (
            <CustomText style={styles.ReKycTime}>{'Update to regain access'}</CustomText>
          )
          : (
            <CustomView style={styles.TimerContainer}>
              <ReKycTimer expiryDate={reKycDate} textStyle={styles.Time} />
              <CustomText style={styles.Time}>{' left'}</CustomText>
            </CustomView>
          )}
      </CustomView>
      <Icon name={'table-arrow-up'} size={16} color={colors.palette.greyA6A} style={styles.RightIcon} />
    </CustomTouchableOpacity>
  )
})
