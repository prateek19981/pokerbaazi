import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, PersonalisedTargetsPrizeItem, PersonalisedTargetsProgressBar } from '@components'
import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { translate } from '@translate'

import { getMilestoneSvg } from './personalised-targets-target-details-get-milestone'

import { styles } from './personalised-targets-target-details-milestone.styles'

type PersonalisedTargetInProgressMilestoneProps = {
  milestoneData: any
  eligibleCoins: number
}

export const PersonalisedTargetInProgressMilestone = (props: PersonalisedTargetInProgressMilestoneProps) => {
  const { milestoneData = {}, eligibleCoins = 0 } = props
  const { coins = 0, milestoneId, prizes = [] } = milestoneData

  const progress = eligibleCoins < coins ? Math.min((100 * eligibleCoins) / coins, 99.99) : 100
  const leftCoinsToEarn = Math.max(coins - eligibleCoins, 0)

  return (
    <View style={styles.InProgressContainer}>
      <View style={styles.InProgressAbsoluteContainer} />
      <View style={styles.InProgressTooltipPoint} />
      <View style={styles.Container}>
        {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
        <CustomText style={styles.TargetCompletedText}>{translate('personalisedTarget.inProgressTargetMilestoneText')}</CustomText>
        {prizes.map((prize, index) => (
          <PersonalisedTargetsPrizeItem
            key={`prize-${index}`}
            showFullTitle={true}
            prize={prize}
            containerStyle={styles.InProgressPrizeContainer}
            textStyle={styles.PrizeText}
            imageStyle={styles.MoneyIcon}
          />
        ))}
        <View style={styles.ProgressContainer}>
          <PersonalisedTargetsProgressBar progressPercentage={progress} />
          <View style={styles.ProgressContentContainer}>
            <CustomText style={styles.EarnText}>
              {`${fixedToDecimal(progress, 2, true)}% completed. Earn `}
              <CustomImage contentFit={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
              <CustomText style={styles.InProgressMoreCoinText}>
                {` ${convertNumberToCommasKLC(fixedToDecimal(leftCoinsToEarn, 2, true))} more coins to win prize.`}
              </CustomText>
            </CustomText>
          </View>
        </View>
      </View>
      <View style={styles.InProgressBottomCutView} />
    </View>
  )
}
