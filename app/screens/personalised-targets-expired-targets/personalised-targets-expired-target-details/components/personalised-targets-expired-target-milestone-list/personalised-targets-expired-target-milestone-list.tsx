import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText } from '@components'
import { addCommasToNumber, images } from '@utils'
import { styles } from './personalised-targets-expired-target-milestone-list.styles'
import { translate } from '@translate'
import { getMilestoneSvg } from '../../../../personalised-targets-target-details/components/personalised-targets-target-details-milestone/personalised-targets-target-details-get-milestone'

export const PersonalisedTargetExpiredTargetMilestoneList = (props) => {
  const { milestoneId = 0, totalClaimedPrizeAmount = 0, totalCoinsSpent = 0, claimCount = 0 } = props.item
  return (
    <CustomImageBackground resizeMode={'contain'} source={images['expired_target_milestone_bg']} style={styles.Container}>
      <View style={styles.MilestoneTagContainer}>
        {getMilestoneSvg(milestoneId, styles.Milestone)}
        <CustomText style={styles.ExpiredText}>EXPIRED</CustomText>
      </View>
      <View style={styles.ClaimContainer}>
        <CustomText style={styles.ClaimText}>Claimed: {claimCount} times</CustomText>
      </View>
      <View style={styles.Divider} />
      <View style={styles.PrizeContainer}>
        <CustomText style={styles.TotalPrizeClaimed}>{translate('personalisedTarget.totalPrizeClaimed')}</CustomText>
        <CustomText style={styles.TotalClaimAmount}>₹ {addCommasToNumber(totalClaimedPrizeAmount)}</CustomText>
      </View>
      <View style={styles.Divider} />
      <View style={styles.CoinContainer}>
        <CustomText style={styles.CoinText}>{translate('personalisedTarget.totalCoinsSpent')}</CustomText>
        <View style={styles.CoinSpentContainer}>
          <CustomImage source={images['money_coin']} style={styles.MoneyIcon} />
          <CustomText style={styles.CoinSpentText}>{addCommasToNumber(totalCoinsSpent)}</CustomText>
        </View>
      </View>
    </CustomImageBackground>
  )
}
