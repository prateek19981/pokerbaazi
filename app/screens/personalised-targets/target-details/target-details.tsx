import React, { useEffect, useRef, useState } from 'react'
import { View, Text, LayoutChangeEvent } from 'react-native'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { addCommasToNumber, fixedToDecimal, getTimeLeft, images, ScrollView } from '@utils'
import { styles } from './target-details.styles'
import { TargetProgressBar } from './components/target-progress-bar/target-progress-bar'
import { TargetMilestone } from './components/target-milestone/target-milestone'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { TargetClaimModal } from './components/target-claim-modal/target-claim-modal'

export enum MILESTONE_STATUS {
    COMPLETED = 'completed',
    IN_PROGRESS = 'inProgress',
    NOT_STARTED = 'notStarted'
}

type TargetDetailsProps = {
    route: { params: { targetId: number | string } }
}

export const TargetDetails = observer((props: TargetDetailsProps) => {
    const { targetId = 0 } = props.route.params
    const progressBarDimensions = useRef({ width: 0, height: 0 })

    const [milestoneHeight, setMilestoneHeight] = useState(0)
    const [lastMilestoneHeight, setLastMilestoneHeight] = useState(0)

    const navigation = useNavigation()
    const store = useStores()

    const { fetchTargetDetails, targetDetails = {}, isLoadingTargetDetails = false, milestoneDetails = [], isTargetClaimModalVisible, claimTargetMilestone } = store.PersonalisedTargetStore
    const { toDate = '', totalCoinsConsumed = 0, totalCoinsEarned = 0, isExpired = '', totalClaimsCount = 0, totalClaimedPrizeAmount = 0 } = targetDetails

    const eligibleCoins = totalCoinsEarned - totalCoinsConsumed

    useEffect(() => {
        if (targetId) {
            fetchTargetDetails(targetId)
        }
    }, [targetId])

    const handleOnPress = () => {
        navigation.navigate('ClaimedDetails', { targetId })
    }

    const claimMilestone = (milestoneId: number) => {
        store.PersonalisedTargetStore.claimTargetMilestone(milestoneId, targetId)
    }


    return (
        <CustomImageBackground source={images['target_details_bg']} style={styles.ImageBackground}>
            <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
            {
                isLoadingTargetDetails ?
                    <LoadProgress visible={true} />
                    :
                    <>
                        <View style={styles.ExpiringContainer}>
                            <CustomImage source={images['close_circle_icon']} style={styles.CloseIcon} />
                            <Text style={styles.ExpiringText}>
                                Expiring in <Text style={styles.ExpiryText}>{getTimeLeft(toDate)}</Text>
                            </Text>
                        </View>
                        <View style={styles.EligibleContainer}>
                            <Text style={styles.EligibleText}>
                                ELIGIBLE COINS
                            </Text>
                            <View style={styles.TargetCoinContainer}>
                                <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                                <Text style={styles.TargetText}>
                                    {fixedToDecimal(addCommasToNumber(eligibleCoins), 2, true)}
                                </Text>
                            </View>
                            <View style={styles.ClaimContainer}>
                                <View style={styles.PrizeContainer}>
                                    <Text style={styles.PrizeText}>
                                        {addCommasToNumber(fixedToDecimal(totalClaimedPrizeAmount, 2, true))}
                                    </Text>
                                    <Text style={styles.PrizeClaimTitle}>
                                        Prize claimed
                                    </Text>
                                </View>
                                <View style={styles.TotalClaimContainer}>
                                    <Text style={styles.PrizeText}>
                                        {totalClaimsCount}
                                    </Text>
                                    <Text style={styles.PrizeClaimTitle}>
                                        Total Claims Done
                                    </Text>
                                </View>
                            </View>
                        </View>
                        <CustomImageBackground source={images['progress_head']} style={styles.ProgressHead} >
                            <CustomImage resizeMode={'contain'} source={images['image_avatar_9']} style={styles.UserAvatar} />
                        </CustomImageBackground>
                        <ScrollView bounces={false} style={styles.ContentContainer}>
                            <View style={styles.ProgressContainer}>
                                <View>
                                    <TargetProgressBar
                                        progressBarHeight={milestoneHeight}
                                        lastMilestoneHeight={lastMilestoneHeight}
                                        eligibleCoins={eligibleCoins}
                                        lastMilestone={milestoneDetails?.[milestoneDetails.length - 1] || {}}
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
                                    <Text style={styles.ViewDetailsText}>
                                        VIEW DETAILS
                                    </Text>
                                    <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.ViewDetailsIcon} />
                                </CustomTouchableOpacity>
                            </View>
                        </ScrollView>
                        <CustomTouchableOpacity onPress={null} style={styles.TermsConditionsContainer}>
                            <Text style={styles.TncText}>
                                Terms and conditions
                            </Text>
                            <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.TncIcon} />
                        </CustomTouchableOpacity>
                    </>
            }
            {isTargetClaimModalVisible && <TargetClaimModal onConfirm={claimMilestone} />}
        </CustomImageBackground>
    )
})