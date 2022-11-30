import React, { useCallback } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, PersonalisedTargetsPrizeItem, CustomImage } from '@components'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'

import { styles } from './milestone.styles'
import { images } from '@utils'

type CompletedMilestoneProps = {
  milestoneData: any
  onClaimPress: (milestone) => void
}

export const CompletedMilestone = (props: CompletedMilestoneProps) => {

  const { milestoneData = {}, onClaimPress } = props
  const { claimCount = 0, milestoneId = 0, prizes = [], isClaimable = false } = milestoneData

  const handleTargetClaimPress = useCallback(() => onClaimPress(milestoneData), [milestoneData])

  return (
    <View style={styles.CompletedContainer}>
      <View style={styles.CompletedAbsoluteContainer} />
      <View style={styles.CompletedTooltipPoint} />
      <View style={styles.CompletedContentContainer}>
        <View>
          {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
          <CustomText style={styles.TargetCompletedText}>{translate('personalisedTarget.completedTargetMilestoneText')}</CustomText>
          {prizes.map((prize, index) => (
            <PersonalisedTargetsPrizeItem
              key={`prize-${index}`}
              prize={prize}
              showFullTitle={true}
              containerStyle={styles.CompletedPrizeContainer}
              textStyle={styles.PrizeText}
              imageStyle={styles.MoneyIcon}/>
          ))}
        </View>
        <View style={styles.ClaimContainer}>
          {
            !isClaimable
              ? (<View style={styles.ClaimedMilestoneContainer}>
                <CustomText style={styles.ClaimedText}>{`CLAIMED`}</CustomText>
                <CustomImage source={images['image_claimed_milestone_icon']} style={styles.ClaimedMilestoneIcon} resizeMode={'cover'} />
              </View>)
              : (
                <>
                  <CustomText style={styles.ClaimedText}>{`CLAIMED: ${claimCount || 0}`}</CustomText>
                  <CustomTouchableOpacity disabled={!isClaimable} onPress={handleTargetClaimPress} style={styles.ClaimButton}>
                    <View style={styles.ClaimCutView} />
                    <CustomText style={styles.ClaimText}>CLAIM</CustomText>
                  </CustomTouchableOpacity>
                </>
                )
          }
        </View>
      </View>
      <View style={styles.CompletedBottomCutView} />
    </View>
  )
}
