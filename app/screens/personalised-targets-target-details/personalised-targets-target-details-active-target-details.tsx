import React, { useCallback, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AnimatedNumber, CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, getPrizeString, IconAvatar, Icon } from '@components'
import { addCommasToNumber, fixedToDecimal, getCountDownTime, images, ScrollView, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'

import { PersonalisedTargetProgressBar } from './components/personalised-targets-target-details-target-progress-bar/personalised-targets-target-details-target-progress-bar'
import { PersonalisedTargetMilestone } from './components/personalised-targets-target-details-target-milestone/personalised-targets-target-details-target-milestone'
import { PersonalisedTargetClaimConfirmationModal } from './components/personalised-targets-target-details-target-claim-confirmation-modal'
import { PersonalisedTargetEligibilityCriteriaModal } from './components/personalised-targets-target-details-eligibility-criteria-modal'

import { styles } from './personalised-targets-target-details.styles'

type PersonalisedTargetActiveTargetDetailsProps = {
  targetId: number | string
}

export const PersonalisedTargetActiveTargetDetails = observer((props: PersonalisedTargetActiveTargetDetailsProps) => {
  const { targetId = 0 } = props

  const navigation = useNavigation()
  const store = useStores()

  const { avatarImage, activeAvatar, avatarExternalImage } = store.AuthStore

  const { targetDetails = {} } = store.PersonalisedTargetStore
  const {
    milestones,
    toDate = '',
    totalCoinsConsumed = 0,
    totalCoinsEarned = 0,
    totalClaimsCount = 0,
    totalClaimedPrizeAmount = 0,
    targetName,
  } = targetDetails

  const eligibleCoins = totalCoinsEarned - totalCoinsConsumed >= 0 ? totalCoinsEarned - totalCoinsConsumed : 0

  const [milestoneHeight, setMilestoneHeight] = useState(0)
  const [lastMilestoneHeight, setLastMilestoneHeight] = useState(0)
  const [milestoneStatusPositions, setMilestoneStatusPositions] = useState([])
  const [isEligibilityCriteriaVisible, setEligibilityCriteriaVisible] = useState(false)
  const [isTargetClaimModalVisible, setTargetClaimModalVisible] = useState(false)
  const [milestoneToClaim, setMilestoneToClaim] = useState(null)
  const [isClaimInProgress, setClaimInProgress] = useState(false)

  const onCoinsLedgerPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.COIN_LEDGER_CLICKED, store.AuthStore, {
      targetId: targetId || '',
      targetName: targetName || '',
    })
    navigation.navigate('PersonalisedTargetCoinsLedger', { targetId })
  }).current

  const onConfirmClaim = async () => {
    setClaimInProgress(true)
    trackEventCleverTap(TRACK_EVENTS.TARGET_MILESTONE_CLAIM_CONFIRM_CLICKED, store.AuthStore, {
      targetId: targetId || '',
      milestoneId: milestoneToClaim.milestoneId,
      targetName: targetName || '',
      prize1: milestoneToClaim.prizes[0] ? getPrizeString(milestoneToClaim.prizes[0], false) : '',
      prize2: milestoneToClaim.prizes[1] ? getPrizeString(milestoneToClaim.prizes[1], false) : '',
    })
    await store.PersonalisedTargetStore.claimTargetMilestone(milestoneToClaim.milestoneId, targetId)
    setClaimInProgress(false)
    setTargetClaimModalVisible(false)
    setMilestoneToClaim(null)
    store.PersonalisedTargetStore.fetchTargetDetails(targetId)
    store.UserStore.getProfileDetails('PersonalisedTargetDetaills', ['personalized_target'])
  }

  const onEligibilityCriteriaPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.ELIGIBILITY_CRITERIA_CLICKED, store.AuthStore, {
      targetId: targetId || '',
      targetName: targetName || '',
    })
    setEligibilityCriteriaVisible(true)
  }).current

  const onEligibilityCriteriaModalClose = useRef(() => setEligibilityCriteriaVisible(false)).current

  const onClaimMilestonePrizePress = useRef((milestone) => {
    trackEventCleverTap(TRACK_EVENTS.CLAIM_MILESTONE_CLICKED, store.AuthStore, {
      targetId: targetId || '',
      milestoneId: milestone.milestoneId || '',
      targetName: targetName || '',
      prize1: milestone.prizes[0] ? getPrizeString(milestone.prizes[0], false) : '',
      prize2: milestone.prizes[1] ? getPrizeString(milestone.prizes[1], false) : '',
    })
    setMilestoneToClaim(milestone)
    setTargetClaimModalVisible(true)
  }).current

  const onTargetClaimModalClose = useCallback(() => {
    trackEventCleverTap(TRACK_EVENTS.TARGET_MILESTONE_CLAIM_CANCEL_CLICKED, store.AuthStore, {
      targetId: targetId || '',
      milestoneId: milestoneToClaim.milestoneId,
      targetName: targetName || '',
      prize1: milestoneToClaim.prizes[0] ? getPrizeString(milestoneToClaim.prizes[0], false) : '',
      prize2: milestoneToClaim.prizes[1] ? getPrizeString(milestoneToClaim.prizes[1], false) : '',
    })
    setTargetClaimModalVisible(false)
  }, [milestoneToClaim, targetId])

  return (
    <>
      <CustomImageBackground resizeMode={'stretch'} source={images.target_details_header_bg} style={styles.MainBg}>
        <View style={styles.HeaderBg}>
          <View style={styles.ExpiringContainer}>
            <CustomImage source={images.close_circle_icon} style={styles.CloseIcon} />
            <CustomText style={styles.ExpiringText}>
              {translate('personalisedTarget.expiringIn')} <CustomText style={styles.ExpiryText}>{getCountDownTime(toDate)}</CustomText>
            </CustomText>
          </View>
        </View>
        <View style={styles.EligibleContainer}>
          <View style={styles.ActiveTargetTagContainer}>
            <CustomImage resizeMode={'contain'} source={images['active_target_tag']} style={styles.ActiveTargetTag} />
          </View>
          <CustomText style={styles.EligibleText}>{translate('personalisedTarget.eligibleCoins')}</CustomText>
          <View style={styles.TargetCoinContainer}>
            <CustomImage source={images.target_coins} style={styles.TargetCoinImage} />
            <AnimatedNumber
              value={addCommasToNumber(fixedToDecimal(eligibleCoins, 2, true))}
              containerStyle={styles.CoinsContainer}
              numberStyle={styles.TargetText}
            />
          </View>
          <View style={styles.ClaimContainer}>
            <View style={styles.PrizeContainer}>
              <CustomText style={styles.PrizeText}>{addCommasToNumber(fixedToDecimal(totalClaimedPrizeAmount, 2, true))}</CustomText>
              <CustomText style={styles.PrizeClaimTitle}>{translate('personalisedTarget.prizeClaimed')}</CustomText>
            </View>
            <View style={styles.TotalClaimContainer}>
              <CustomText style={styles.PrizeText}>{totalClaimsCount}</CustomText>
              <CustomText style={styles.PrizeClaimTitle}>{translate('personalisedTarget.totalClaimsDone')}</CustomText>
            </View>
          </View>
        </View>
      </CustomImageBackground>
      <CustomImageBackground resizeMode={'stretch'} source={images.td_arc_bg} style={styles.ArcBg}>
        <CustomImageBackground source={images.progress_head} style={styles.ProgressHead}>
          <IconAvatar icon={avatarImage} style={styles.UserAvatar} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage}/>
        </CustomImageBackground>
        <ScrollView bounces={false} style={styles.ScrollContainer} contentContainerStyle={styles.ContentContainer}>
          <View style={styles.ProgressContainer}>
            <PersonalisedTargetProgressBar
              progressBarHeight={milestoneHeight}
              lastMilestoneHeight={lastMilestoneHeight}
              milestoneStatusPositions={milestoneStatusPositions}
              milestones={milestones}
              eligibleCoins={eligibleCoins}
            />
            <View style={styles.MilestoneContainer}>
              <PersonalisedTargetMilestone
                setMilestoneHeight={setMilestoneHeight}
                setLastMilestoneHeight={setLastMilestoneHeight}
                setMilestoneStatusPositions={setMilestoneStatusPositions}
                milestones={milestones || []}
                eligibleCoins={eligibleCoins}
                onClaimPress={onClaimMilestonePrizePress}
              />
            </View>
          </View>
          <CustomTouchableOpacity onPress={onCoinsLedgerPress} style={styles.ViewDetailsButton}>
            <CustomText style={styles.ViewDetailsText}>{translate('personalisedTarget.coinsLedger')}</CustomText>
            <Icon name={'more-arrow'} size={10} color={colors.palette.white} style={styles.ViewDetailsIcon} />
          </CustomTouchableOpacity>
        </ScrollView>
        <CustomTouchableOpacity onPress={onEligibilityCriteriaPress} style={styles.TermsConditionsContainer}>
          <CustomText style={styles.TncText}>{translate('personalisedTarget.eligibilityCriteria')}</CustomText>
          <Icon name={'table-arrow-up'} size={12} color={colors.palette.white} />
        </CustomTouchableOpacity>
      </CustomImageBackground>

      <PersonalisedTargetClaimConfirmationModal
        isVisible={isTargetClaimModalVisible}
        milestoneToClaim={milestoneToClaim}
        onConfirm={onConfirmClaim}
        onCloseModal={onTargetClaimModalClose}
        isClaimInProgress={isClaimInProgress}
      />

      <PersonalisedTargetEligibilityCriteriaModal
        isVisible={isEligibilityCriteriaVisible}
        targetData={targetDetails}
        onCloseModal={onEligibilityCriteriaModalClose}
      />
    </>
  )
})
