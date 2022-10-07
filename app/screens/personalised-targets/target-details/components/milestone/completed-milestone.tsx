import React from 'react'
import { View } from 'react-native'

import { addKLCToNumber, convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'

import { styles } from './milestone.styles'

type CompletedMilestoneProps = {
  milestoneData: any
}

export const CompletedMilestone = (props: CompletedMilestoneProps) => {
  const store = useStores()

  const { setClaimModalVisible, setMilestoneClaimId } = store.PersonalisedTargetStore

  const { milestoneData = {} } = props
  const { claimCount = 0, commission = 0, tournament = '', rcb = 0, rcc = 0, milestoneId = 0 } = milestoneData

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
          {rcc ? (
            <View style={styles.CompletedPrizeContainer}>
              <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
              <CustomText numberOfLines={1} style={styles.PrizeText}>
                {`${convertNumberToCommasKLC(fixedToDecimal(rcc, 2, true))} Real Cash Commission`}
              </CustomText>
            </View>
          ) : null}
          {rcb ? (
            <View style={styles.CompletedPrizeContainer}>
              <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
              <CustomText numberOfLines={1} style={styles.PrizeText}>
                {`${convertNumberToCommasKLC(fixedToDecimal(rcb, 2, true))} Real Cash Bonus`}
              </CustomText>
            </View>
          ) : null}
          {tournament ? (
            <View style={styles.CompletedPrizeContainer}>
              <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={styles.MoneyIcon} />
              <CustomText numberOfLines={1} style={styles.PrizeText}>
                {`TICKET: ${tournament}`}
              </CustomText>
            </View>
          ) : null}
          {commission ? (
            <View style={styles.CompletedPrizeContainer}>
              <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
              <CustomText numberOfLines={1} style={styles.PrizeText}>
                {`${convertNumberToCommasKLC(fixedToDecimal(commission, 2, true))} Commission`}
              </CustomText>
            </View>
          ) : null}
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
