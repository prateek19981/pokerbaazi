import React from 'react'
import { View } from 'react-native'
import { CustomText, PersonalisedTargetsPrizeItem } from '@components'
import { translate } from '@translate'

import { getMilestoneSvg } from './personalised-targets-target-details-get-milestone'

import { styles } from './personalised-targets-target-details-milestone.styles'

type PersonalisedTargetNotStartedMilestoneProps = {
  milestoneData: any
}

export const PersonalisedTargetNotStartedMilestone = (props: PersonalisedTargetNotStartedMilestoneProps) => {
  const { milestoneData = {} } = props
  const { prizes = [], milestoneId } = milestoneData

  return (
    <View style={styles.NotStartedContainer}>
      <View style={styles.NotStartedAbsoluteContainer} />
      <View style={styles.NotStartedTooltipPoint} />
      <View style={styles.Container}>
        {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
        <CustomText style={styles.TargetCompletedText}>{translate('personalisedTarget.inProgressTargetMilestoneText')}</CustomText>
        {prizes.map((prize, index) => (
          <PersonalisedTargetsPrizeItem
            key={`prize-${index}`}
            showFullTitle={true}
            prize={prize}
            containerStyle={styles.NotStartedPrizeContainer}
            textStyle={styles.PrizeText}
            imageStyle={styles.MoneyIcon}
          />
        ))}
      </View>
      <View style={styles.NotStartedBottomCutView} />
    </View>
  )
}
