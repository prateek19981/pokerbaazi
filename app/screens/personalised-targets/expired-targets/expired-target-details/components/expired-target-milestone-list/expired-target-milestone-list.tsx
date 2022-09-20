import React from 'react'
import { View, Text } from 'react-native'

import { CustomImage, CustomImageBackground } from '@components'
import { addCommasToNumber, images } from '@utils'
import { styles } from './expired-target-milestone-list.styles'
import { translate } from '@translate'
import { getMilestoneSvg } from '../../../../target-details/components/milestone/get-milestone'

export const ExpiredTargetMilestoneList = (props) => {
  const {
    milestoneId = 0,
    totalClaimedPrizeAmount = 0,
    totalCoinsSpent = 0,
    claimCount = 0
  } = props.item
  return (
        <CustomImageBackground resizeMode={'contain'} source={images['expired_target_milestone_bg']} style={styles.Container}>
            <View style={styles.MilestoneTagContainer}>
                {getMilestoneSvg(milestoneId, styles.Milestone)}
                <Text style={styles.ExpiredText}>
                    EXPIRED
                </Text>
            </View>
            <View style={styles.ClaimContainer}>
                <Text style={styles.ClaimText}>Claimed: {claimCount} times</Text>
            </View>
            <View style={styles.Divider} />
            <View style={styles.PrizeContainer}>
                <Text style={styles.TotalPrizeClaimed}>
                    {translate('personalisedTarget.totalPrizeClaimed')}
                </Text>
                <Text style={styles.TotalClaimAmount}>
                    ₹ {addCommasToNumber(totalClaimedPrizeAmount)}
                </Text>
            </View>
            <View style={styles.Divider} />
            <View style={styles.CoinContainer}>
                <Text style={styles.CoinText}>
                    {translate('personalisedTarget.totalCoinsSpent')}
                </Text>
                <View style={styles.CoinSpentContainer}>
                    <CustomImage source={images['money_coin']} style={styles.MoneyIcon} />
                    <Text style={styles.CoinSpentText}>
                        {addCommasToNumber(totalCoinsSpent)}
                    </Text>
                </View>
            </View>
        </CustomImageBackground>
  )
}
