import React from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { CustomImage, CustomText } from '@components'
import { ProgressBar } from '../../../components/progress-bar'
import { styles } from './milestone.styles'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'
import { MilestonePrizeView } from '../../../components/milestone-prize-view/milestone-prize-view'

type InProgressMilestoneProps = {
    milestoneData: any
    eligibleCoins: number
}

export const InProgressMilestone = (props: InProgressMilestoneProps) => {
    const { milestoneData = {}, eligibleCoins = 0 } = props
    const {
        coins = 0,
        milestoneId,
        prizeList = []
    } = milestoneData

    const progress = eligibleCoins < coins ? (100 * eligibleCoins) / coins : 100
    const leftCoinsToEarn = coins - eligibleCoins

    return (
        <View style={styles.InProgressContainer}>
            <View style={styles.InProgressAbsoluteContainer} />
            <View style={styles.InProgressTooltipPoint} />
            <View style={styles.Container}>
                {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
                <CustomText style={styles.TargetCompletedText}>
                    {translate('personalisedTarget.inProgressTargetMilestoneText')}
                </CustomText>
                <MilestonePrizeView prizeList={prizeList} prizeContainerStyle={styles.InProgressPrizeContainer} prizeTextStyle={styles.PrizeText} iconStyle={styles.MoneyIcon} />
                <View style={styles.ProgressContainer}>
                    <ProgressBar progressPercentage={progress} />
                    <View style={styles.ProgressContentContainer}>
                        <CustomText style={styles.EarnText}>
                            {`${fixedToDecimal(progress, 2, true)}% completed. Earn`}
                        </CustomText>
                        <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                        <CustomText style={styles.InProgressMoreCoinText}>
                            {`${convertNumberToCommasKLC(fixedToDecimal(leftCoinsToEarn, 2, true))} more coins to win prize.`}
                        </CustomText>
                    </View>
                </View>
            </View>
            <View style={styles.InProgressBottomCutView} />
        </View>
    )
}
