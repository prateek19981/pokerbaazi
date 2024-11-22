import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomImage, CustomShadowedView, CustomText, CustomTouchable, CustomView, Icon } from '@components'
import { makeStyles } from './re-kyc-nudge.style'
import { getImage } from '@assets'
import { colors } from '@theme'
import { RE_KYC_STATUS } from '@constants'

interface ReKycNudgeProps {
  navigation: FunctionType
  reKycStatus: string
}

export const ReKycNudge = observer((props: ReKycNudgeProps) => {
  const { navigation, reKycStatus } = props
  const moreThan10Days = reKycStatus === RE_KYC_STATUS.GRACE
  const reKycExpired = reKycStatus === RE_KYC_STATUS.EXPIRED
  const styles = makeStyles(moreThan10Days)

  const imageSource = moreThan10Days ? 'image_orange_warning' : 'image_red_warning'
  return (
    <CustomTouchable onPress={navigation}>
      <CustomShadowedView style={styles.NudgeContainer}>
        <CustomView style={styles.RightContainer}>
          <CustomImage source={getImage(imageSource)} style={styles.Image} />
          <CustomView>
            <CustomView style={styles.RightContainer}>
              <CustomText style={styles.Text}>{'View KYC Details'}</CustomText>
            </CustomView>
            <CustomView>
              <CustomText style={styles.SubText}>
                {reKycExpired ? 'Your KYC has been expired' : 'Update/Renew KYC before it expires'}
              </CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.MoreIcon}>
          <Icon name="more-arrow" color={colors.palette.greyA6A} />
        </CustomView>
      </CustomShadowedView>
    </CustomTouchable>
  )
})
