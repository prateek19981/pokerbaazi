import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AnimatedNumber, CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, IconAvatar, ScreenHeader } from '@components'
import { addCommasToNumber, fixedToDecimal, getCountDownTime, images, ScrollView } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

import { TargetProgressBar } from './components/target-progress-bar/target-progress-bar'
import { TargetMilestone } from './components/target-milestone/target-milestone'
import { TargetClaimModal } from './components/target-claim-modal/target-claim-modal'
import { EligibilityCriteriaModal } from './components/eligibility-criteria-modal'

import { styles } from './target-details.styles'
import { TargetClaimCongratulationModal } from './components/target-claim-congratulation-modal/target-claim-congratulation-modal'

export enum MILESTONE_STATUS {
  COMPLETED = 'completed',
  IN_PROGRESS = 'inProgress',
  NOT_STARTED = 'notStarted',
}

type TargetDetailsProps = {
  route: { params: { targetId: number | string } }
}

export const TargetDetails = observer((props: TargetDetailsProps) => {
  const { targetId = 0 } = props.route.params

  const [milestoneHeight, setMilestoneHeight] = useState(0)
  const [lastMilestoneHeight, setLastMilestoneHeight] = useState(0)

  const navigation = useNavigation()
  const store = useStores()

  const { avatarImage } = store.AuthStore

  const {
    targetDetails = {},
    // isLoadingTargetDetails = false,
    milestoneDetails = [],
    isTargetClaimModalVisible,
    isRewardClaimedModalVisible,
    isClaimTriggered
  } = store.PersonalisedTargetStore
  const {
    toDate = '',
    totalCoinsConsumed = 0,
    totalCoinsEarned = 0,
    totalClaimsCount = 0,
    totalClaimedPrizeAmount = 0,
  } = targetDetails

  const eligibleCoins = (totalCoinsEarned - totalCoinsConsumed) >= 0 ? totalCoinsEarned - totalCoinsConsumed : 0

  const handleOnPress = () => {
    navigation.navigate('ClaimedDetails', { targetId })
  }

  const claimMilestone = (milestoneId: number) => {
    store.PersonalisedTargetStore.claimTargetMilestone(milestoneId, targetId)
  }

  const renderModal = () => {
    store.PersonalisedTargetStore.setShowEligibilityModal(true)
  }

  useEffect(() => {
    return () => {
      store.PersonalisedTargetStore.resetTargetDetails()
    }
  }, [])

  useEffect(() => {
    if (targetId) {
      store.PersonalisedTargetStore.fetchTargetDetails(targetId)
    }
  }, [targetId])

  return (
    <CustomImageBackground source={images.target_details_bg} style={styles.ImageBackground}>
      <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
      {
        <>
          <View>
            <CustomImageBackground resizeMode={'stretch'} source={images.target_details_header_bg} style={styles.MainBg}>
              <View style={styles.HeaderBg}>
                <View style={styles.ExpiringContainer}>
                  <CustomImage source={images.close_circle_icon} style={styles.CloseIcon} />
                  <CustomText style={styles.ExpiringText}>
                    Expiring in <CustomText style={styles.ExpiryText}>{getCountDownTime(toDate)}</CustomText>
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
                  <AnimatedNumber value={addCommasToNumber(fixedToDecimal(eligibleCoins, 2, true))} containerStyle={styles.CoinsContainer} numberStyle={styles.TargetText} />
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
                <IconAvatar icon={avatarImage} style={styles.UserAvatar} />
              </CustomImageBackground>
              <ScrollView bounces={false} style={styles.ContentContainer}>
                <View style={styles.ProgressContainer}>
                  <View>
                    <TargetProgressBar
                      progressBarHeight={milestoneHeight}
                      lastMilestoneHeight={lastMilestoneHeight}
                      eligibleCoins={eligibleCoins}
                      lastMilestone={milestoneDetails?.[milestoneDetails.length - 1] || {}}
                      isClaimTriggered={isClaimTriggered}
                    />
                  </View>
                  <View style={styles.MilestoneContainer}>
                    <TargetMilestone
                      setMilestoneHeight={setMilestoneHeight}
                      setLastMilestoneHeight={setLastMilestoneHeight}
                      milestones={milestoneDetails || []}
                      eligibleCoins={eligibleCoins}
                    />
                  </View>
                </View>
                <View>
                  <CustomTouchableOpacity onPress={handleOnPress} style={styles.ViewDetailsButton}>
                    <CustomText style={styles.ViewDetailsText}>{translate('personalisedTarget.coinsLedger')}</CustomText>
                    <CustomImage resizeMode={'contain'} source={images.thin_arrow_down} style={styles.ViewDetailsIcon} />
                  </CustomTouchableOpacity>
                </View>
              </ScrollView>
              <CustomTouchableOpacity onPress={renderModal} style={styles.TermsConditionsContainer}>
                <CustomText style={styles.TncText}>{translate('personalisedTarget.eligibilityCriteria')}</CustomText>
                <CustomImage resizeMode={'contain'} source={images.thin_arrow_down} style={styles.TncIcon} />
              </CustomTouchableOpacity>
            </CustomImageBackground>
          </View>
        </>
      }
      {isTargetClaimModalVisible && <TargetClaimModal onConfirm={claimMilestone} />}
      {<EligibilityCriteriaModal targetData={targetDetails}/>}
      {isRewardClaimedModalVisible && <TargetClaimCongratulationModal />}
    </CustomImageBackground>
  )
})
