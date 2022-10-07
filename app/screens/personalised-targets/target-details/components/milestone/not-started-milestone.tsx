import React from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { CustomImage, CustomText } from '@components'
import { translate } from '@translate'

import { getMilestoneSvg } from './get-milestone'

import { styles } from './milestone.styles'

type NotStartedMilestoneProps = {
  milestoneData: any
}

export const NotStartedMilestone = (props: NotStartedMilestoneProps) => {
  const { milestoneData = {} } = props
  const { commission = 0, tournament = '', rcb = 0, rcc = 0, milestoneId } = milestoneData
  return (
    <View style={styles.NotStartedContainer}>
      <View style={styles.NotStartedAbsoluteContainer} />
      <View style={styles.NotStartedTooltipPoint} />
      <View style={styles.Container}>
        {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
        <CustomText style={styles.TargetCompletedText}>{translate('personalisedTarget.inProgressTargetMilestoneText')}</CustomText>
        {rcc ? (
          <View style={styles.NotStartedPrizeContainer}>
            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
            <CustomText numberOfLines={1} style={styles.PrizeText}>
              {`${convertNumberToCommasKLC(fixedToDecimal(rcc, 2, true))} Real Cash Commission`}
            </CustomText>
          </View>
        ) : null}
        {rcb ? (
          <View style={styles.NotStartedPrizeContainer}>
            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
            <CustomText numberOfLines={1} style={styles.PrizeText}>
              {`${convertNumberToCommasKLC(fixedToDecimal(rcb, 2, true))} Real Cash Bonus`}
            </CustomText>
          </View>
        ) : null}
        {tournament ? (
          <View style={styles.NotStartedPrizeContainer}>
            <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={styles.MoneyIcon} />
            <CustomText numberOfLines={1} style={styles.PrizeText}>
              {`TICKET: ${tournament}`}
            </CustomText>
          </View>
        ) : null}
        {commission ? (
          <View style={styles.NotStartedPrizeContainer}>
            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
            <CustomText numberOfLines={1} style={styles.PrizeText}>
              {`${convertNumberToCommasKLC(fixedToDecimal(commission, 2, true))} Commission`}
            </CustomText>
          </View>
        ) : null}
      </View>
      <View style={styles.NotStartedBottomCutView} />
    </View>
  )
}
