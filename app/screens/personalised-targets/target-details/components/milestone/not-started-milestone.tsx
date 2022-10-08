import React from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { CustomImage, CustomText } from '@components'
import { translate } from '@translate'

import { getMilestoneSvg } from './get-milestone'

import { styles } from './milestone.styles'
import { MilestonePrizeView } from '../../../components/milestone-prize-view/milestone-prize-view'


type NotStartedMilestoneProps = {
  milestoneData: any
}

export const NotStartedMilestone = (props: NotStartedMilestoneProps) => {
  const { milestoneData = {} } = props
  const {
    prizeList = [],
    milestoneId
  } = milestoneData

  return (
    <View style={styles.NotStartedContainer}>
      <View style={styles.NotStartedAbsoluteContainer} />
      <View style={styles.NotStartedTooltipPoint} />
      <View style={styles.Container}>
        {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
        <CustomText style={styles.TargetCompletedText}>{translate('personalisedTarget.inProgressTargetMilestoneText')}</CustomText>
        <MilestonePrizeView numberOfLines={1} prizeList={prizeList} prizeContainerStyle={styles.NotStartedPrizeContainer} prizeTextStyle={styles.PrizeText} iconStyle={styles.MoneyIcon} />
      </View>
      <View style={styles.NotStartedBottomCutView} />
    </View>
  )
}
