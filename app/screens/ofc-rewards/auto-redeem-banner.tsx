import { CustomText, CustomView } from '@components'
import React from 'react'
import { makeStyles } from './auto-redeem-banner.styles'
import { OfcRewardShimmer } from './components/ofc-reward-shimmer'

export const AutoRedeem = () => {
  const styles = makeStyles()
  return (
    <CustomView style={styles.AutoRedeemBackground}>
      <CustomText style={styles.AutoRedeemText}>Auto-redeems at expiry</CustomText>
      <CustomView style={styles.Triangle} />
      <OfcRewardShimmer slideAnimationStyle={styles.SlideAnimationStyle} />
    </CustomView>
  )
}
