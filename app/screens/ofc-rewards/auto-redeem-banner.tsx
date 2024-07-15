import React from 'react'

import { CustomFastText, CustomView } from '@components'

import { makeStyles } from './auto-redeem-banner.styles'
import { OfcRewardShimmer } from './components/ofc-reward-shimmer'

export const AutoRedeem = () => {
  const styles = makeStyles()
  return (
    <CustomView style={styles.AutoRedeemBackground}>
      <CustomFastText style={styles.AutoRedeemText}>Auto-redeems at expiry</CustomFastText>
      <CustomView style={styles.Triangle} />
      <OfcRewardShimmer slideAnimationStyle={styles.SlideAnimationStyle} />
    </CustomView>
  )
}
