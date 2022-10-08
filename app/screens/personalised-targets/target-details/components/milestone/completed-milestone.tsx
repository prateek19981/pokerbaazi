import React from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'
import { MilestonePrizeView } from '../../../components/milestone-prize-view/milestone-prize-view'


import { styles } from './milestone.styles'

type CompletedMilestoneProps = {
  milestoneData: any
}

export const CompletedMilestone = (props: CompletedMilestoneProps) => {
  const store = useStores()

  const { setClaimModalVisible, setMilestoneClaimId } = store.PersonalisedTargetStore

  const { milestoneData = {} } = props
  const {
    claimCount = 0,
    milestoneId = 0,
    prizeList = []
  } = milestoneData

  const handleTargetClaimPress = () => {
    setClaimModalVisible(true)
    setMilestoneClaimId(milestoneId)
  }

  return (
    <View style={styles.CompletedContainer}>
      <View style={styles.CompletedAbsoluteContainer} />
      <View style={styles.CompletedTooltipPoint} />
      <View style={styles.CompletedContentContainer}>
        <View>
          {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
          <CustomText style={styles.TargetCompletedText}>{translate('personalisedTarget.completedTargetMilestoneText')}</CustomText>
          <MilestonePrizeView prizeList={prizeList} prizeContainerStyle={styles.CompletedPrizeContainer} prizeTextStyle={styles.PrizeText} iconStyle={styles.MoneyIcon} />
        </View>
        <View style={styles.ClaimContainer}>
          <CustomText style={styles.ClaimedText}>{`CLAIMED: ${claimCount || 0}`}</CustomText>
          <CustomTouchableOpacity onPress={handleTargetClaimPress} style={styles.ClaimButton}>
            <View style={styles.ClaimCutView} />
            <CustomText style={styles.ClaimText}>CLAIM</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
      <View style={styles.CompletedBottomCutView} />
    </View>
  )
}
