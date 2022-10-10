import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AnimatedNumber, CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, IconAvatar, ScreenHeader } from '@components'
import { addCommasToNumber, fixedToDecimal, getCountDownTime, images, ScrollView } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors, Icon } from '@theme'

import { TargetProgressBar } from './components/target-progress-bar/target-progress-bar'
import { TargetMilestone } from './components/target-milestone/target-milestone'
import { TargetClaimConfirmationModal } from './components/target-claim-confirmation-modal'
import { EligibilityCriteriaModal } from './components/eligibility-criteria-modal'
import { TargetClaimCongratulationModal } from './components/target-claim-congratulation-modal/target-claim-congratulation-modal'

import { styles } from './target-details.styles'

export enum MILESTONE_STATUS {
    COMPLETED = 'completed',
    IN_PROGRESS = 'inProgress',
    NOT_STARTED = 'notStarted',
}

type ActiveTargetDetailsProps = {
    targetId: number | string
}

export const ActiveTargetDetails = observer((props: ActiveTargetDetailsProps) => {
    const { targetId = 0 } = props

    const [milestoneHeight, setMilestoneHeight] = useState(0)
    const [lastMilestoneHeight, setLastMilestoneHeight] = useState(0)
    const [isEligibilityCriteriaVisible, setEligibilityCriteriaVisible] = useState(false)
    const [isTargetClaimModalVisible, setTargetClaimModalVisible] = useState(false)
    const [isCongratulationModalVisible, setCongratulationModalVisible] = useState(false)
    const [milestoneToClaim, setMilestoneToClaim] = useState(null)
    const [isClaimInProgress, setClaimInProgress] = useState(false)

    const navigation = useNavigation()
    const store = useStores()

    const { avatarImage } = store.AuthStore

    const { targetDetails = {} } = store.PersonalisedTargetStore
    const { milestones, toDate = '', totalCoinsConsumed = 0, totalCoinsEarned = 0, totalClaimsCount = 0, totalClaimedPrizeAmount = 0, isExpired = false } = targetDetails

    const eligibleCoins = (totalCoinsEarned - totalCoinsConsumed) >= 0 ? totalCoinsEarned - totalCoinsConsumed : 0

    const onCoinsLedgerPress = useRef(() => navigation.navigate('PersonalisedTargetCoinsLedger', { targetId })).current

    const onConfirmClaim = async () => {
        setClaimInProgress(true)
        await store.PersonalisedTargetStore.claimTargetMilestone(milestoneToClaim.milestoneId, targetId)
        setClaimInProgress(false)
        setTargetClaimModalVisible(false)
        store.PersonalisedTargetStore.fetchTargetDetails(targetId)
    }

    const onEligibilityCriteriaPress = useRef(() => setEligibilityCriteriaVisible(true)).current

    const onEligibilityCriteriaModalClose = useRef(() => setEligibilityCriteriaVisible(false)).current

    const onTargetClaimModalClose = useRef(() => setTargetClaimModalVisible(false)).current

    const onClaimMilestonePrizePress = useRef((milestone) => {
        setMilestoneToClaim(milestone)
        setTargetClaimModalVisible(true)
    }).current

    const onCongratulationModalClose = useRef(() => {
        setCongratulationModalVisible(false)
        setMilestoneToClaim(null)
    }).current

    const onNumberAnimationFinished = useCallback(() => {
        if (milestoneToClaim) {
            setCongratulationModalVisible(true)
        }
    }, [milestoneToClaim])

    return (<>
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
                        <AnimatedNumber
                            value={addCommasToNumber(fixedToDecimal(eligibleCoins, 2, true))}
                            containerStyle={styles.CoinsContainer}
                            numberStyle={styles.TargetText}
                            onAnimationFinished={onNumberAnimationFinished}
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
                    <IconAvatar icon={avatarImage} style={styles.UserAvatar} />
                </CustomImageBackground>
                <ScrollView bounces={false} style={styles.ContentContainer}>
                    <View style={styles.ProgressContainer}>
                        <TargetProgressBar
                            progressBarHeight={milestoneHeight}
                            lastMilestoneHeight={lastMilestoneHeight}
                            milestones={milestones}
                            eligibleCoins={eligibleCoins}
                        />
                        <View style={styles.MilestoneContainer}>
                            <TargetMilestone
                                setMilestoneHeight={setMilestoneHeight}
                                setLastMilestoneHeight={setLastMilestoneHeight}
                                milestones={milestones || []}
                                eligibleCoins={eligibleCoins}
                                onClaimPress={onClaimMilestonePrizePress}
                            />
                        </View>
                    </View>
                    <View>
                        <CustomTouchableOpacity onPress={onCoinsLedgerPress} style={styles.ViewDetailsButton}>
                            <CustomText style={styles.ViewDetailsText}>{translate('personalisedTarget.coinsLedger')}</CustomText>
                            <CustomImage resizeMode={'contain'} source={images.thin_arrow_down} style={styles.ViewDetailsIcon} />
                        </CustomTouchableOpacity>
                    </View>
                </ScrollView>
                <CustomTouchableOpacity onPress={onEligibilityCriteriaPress} style={styles.TermsConditionsContainer}>
                    <CustomText style={styles.TncText}>{translate('personalisedTarget.eligibilityCriteria')}</CustomText>
                    <Icon name={'table-arrow-up'} size={12} color={colors.palette.white} />
                </CustomTouchableOpacity>
            </CustomImageBackground>
        </View>
        <TargetClaimConfirmationModal
            isVisible={isTargetClaimModalVisible}
            milestoneToClaim={milestoneToClaim}
            onConfirm={onConfirmClaim}
            onCloseModal={onTargetClaimModalClose}
            isClaimInProgress={isClaimInProgress}
        />

        <TargetClaimCongratulationModal
            isVisible={isCongratulationModalVisible && milestoneToClaim}
            milestoneData={milestoneToClaim}
            onCloseModal={onCongratulationModalClose}
        />
        <EligibilityCriteriaModal
            isVisible={isEligibilityCriteriaVisible}
            targetData={targetDetails}
            onCloseModal={onEligibilityCriteriaModalClose}
        />
    </>
    )
})
