import React from 'react'
import { View, Text } from 'react-native'

import { addCommasToNumber, addKLCToNumber, fixedToDecimal, images } from '@utils'
import { CustomImage } from '@components'
import { ProgressBar } from '../../../components/progress-bar'
import { styles } from './milestone.styles'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'

type InProgressMilestoneProps = {
    milestoneData: any
    eligibleCoins: number
}

export const InprogressMilestone = (props: InProgressMilestoneProps) => {
  const { milestoneData = {}, eligibleCoins = 0 } = props
  const {
    hands = 0,
    coins = 0,
    claimCount = 0,
    commission = 0,
    tournament = "",
    rcb = 0,
    rcc = 0,
    milestoneId
  } = milestoneData

  const progress = eligibleCoins < coins ? (100 * eligibleCoins) / coins : 100
  const leftCoinsToEarn = coins - eligibleCoins

  return (
        <View style={styles.InProgressContainer}>
            <View style={styles.InProgressAbsoluteContainer}/>
            <View style={styles.InProgressTooltipPoint}/>
            <View style={styles.Container}>
                    {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
                <Text style={styles.TargetCompletedText}>
                    {translate('personalisedTarget.inProgressTargetMilestoneText')}
                </Text>
                {
                    rcc
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <Text numberOfLines={1} style={styles.PrizeText}>
                            {`${rcc.toString().length <= 3 ? rcc : addKLCToNumber(rcc)} Real Cash Commission`}
                        </Text>
                    </View> : null
                }
                {
                    rcb
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <Text numberOfLines={1} style={styles.PrizeText}>
                            {`${rcb.toString().length <= 3 ? rcb : addKLCToNumber(rcb)} Real Cash Bonus`}
                        </Text>
                    </View> : null
                }
                {
                    tournament
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={styles.MoneyIcon} />
                        <Text numberOfLines={1} style={styles.PrizeText}>
                            {`TICKET: ${tournament}`}
                        </Text>
                    </View> : null
                }
                {
                    commission
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <Text numberOfLines={1} style={styles.PrizeText}>
                            {`${commission.toString().length <= 3 ? commission : addKLCToNumber(commission)} Commission`}
                        </Text>
                    </View> : null
                }
                <View style={styles.ProgressContainer}>
                    <ProgressBar progressPercentage={progress} />
                    <View style={styles.ProgressContentContainer}>
                        <Text style={styles.EarnText}>
                            {`${Math.round(progress)}% completed. Earn`}
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                        <Text style={styles.InProgressMoreCoinText}>
                            {`${fixedToDecimal(addCommasToNumber(leftCoinsToEarn), 2, true)} more coins to win prize.`}
                        </Text>
                    </View>
                </View>
            </View>
            <View style={styles.InProgressBottomCutView} />
        </View>
  )
}
