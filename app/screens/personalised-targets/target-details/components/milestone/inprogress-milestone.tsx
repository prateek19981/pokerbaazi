import React from 'react'
import { View } from 'react-native'

import { addCommasToNumber, addKLCToNumber, fixedToDecimal, images } from '@utils'
import { CustomImage, CustomText } from '@components'
import { ProgressBar } from '../../../components/progress-bar'
import { styles } from './milestone.styles'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'

type InProgressMilestoneProps = {
    milestoneData: any
    eligibleCoins: number
}

export const InProgressMilestone = (props: InProgressMilestoneProps) => {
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
                <CustomText style={styles.TargetCompletedText}>
                    {translate('personalisedTarget.inProgressTargetMilestoneText')}
                </CustomText>
                {
                    rcc
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <CustomText numberOfLines={1} style={styles.PrizeText}>
                            {`${rcc.toString().length <= 3 ? rcc : addKLCToNumber(rcc)} Real Cash Commission`}
                        </CustomText>
                    </View> : null
                }
                {
                    rcb
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <CustomText numberOfLines={1} style={styles.PrizeText}>
                            {`${rcb.toString().length <= 3 ? rcb : addKLCToNumber(rcb)} Real Cash Bonus`}
                        </CustomText>
                    </View> : null
                }
                {
                    tournament
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={styles.MoneyIcon} />
                        <CustomText numberOfLines={1} style={styles.PrizeText}>
                            {`TICKET: ${tournament}`}
                        </CustomText>
                    </View> : null
                }
                {
                    commission
                      ? <View style={styles.InProgressPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <CustomText numberOfLines={1} style={styles.PrizeText}>
                            {`${commission.toString().length <= 3 ? commission : addKLCToNumber(commission)} Commission`}
                        </CustomText>
                    </View> : null
                }
                <View style={styles.ProgressContainer}>
                    <ProgressBar progressPercentage={progress} />
                    <View style={styles.ProgressContentContainer}>
                        <CustomText style={styles.EarnText}>
                            {`${Math.round(progress)}% completed. Earn`}
                        </CustomText>
                        <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                        <CustomText style={styles.InProgressMoreCoinText}>
                            {`${fixedToDecimal(addCommasToNumber(leftCoinsToEarn), 2, true)} more coins to win prize.`}
                        </CustomText>
                    </View>
                </View>
            </View>
            <View style={styles.InProgressBottomCutView} />
        </View>
  )
}
