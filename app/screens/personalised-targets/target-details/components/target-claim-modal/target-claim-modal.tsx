import React, { useRef } from 'react'
import { View, Text } from 'react-native'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, SwipeModal } from '@components'
import { addCommasToNumber, addKLCToNumber, fixedToDecimal, images } from '@utils'
import { styles } from './target-claim-modal.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'

type TargetClaimModalProps = {
    onConfirm: (milestoneId: number) => void
}

export const TargetClaimModal = observer((props: TargetClaimModalProps) => {
    const store = useStores()
    const {isTargetClaimModalVisible, setClaimModalVisible, milestoneDetails, milestoneClaimId} = store.PersonalisedTargetStore
    const { onConfirm } = props

    const milestoneData = milestoneClaimId ? milestoneDetails.find(milestone => milestone.milestoneId === milestoneClaimId) || {} : {}
    const {
        commission = 0,
        tournament = "",
        rcb = 0,
        rcc = 0,
        coins = 0
    } = milestoneData
    
    const closeModal = useRef(() => {
        setClaimModalVisible(false)
    }).current

    const showModal = useRef(() => {
        setClaimModalVisible(true)
    }).current

    const handleClaim = () => onConfirm(milestoneClaimId)

    return (
        <SwipeModal
            onBackdropPress={closeModal}
            onModalHide={closeModal}
            showHeader={false}
            animationOffset={-350}
            isVisible={isTargetClaimModalVisible}
            onModalShow={showModal}
            inOutAnimation={'slide'}
            slideDirection={'top'}
        >
            <CustomImageBackground resizeMode={'stretch'} source={images['target_claim_bg']}
            imageStyle={styles.BgImage} 
            style={styles.ImageContainer} >
                <View style={styles.TargetIconContainer}>
                    <CustomImage source={images['target_icon']} style={styles.TargetIcon} />
                </View>
                <View style={styles.PrizeContainer}>
                    <Text style={styles.CoinsText}>
                        {translate('personalisedTarget.totalCoinsToBeUsed')}
                    </Text>
                    <View style={styles.TargetCoinContainer}>
                        <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                        <Text style={styles.TargetText}>
                            {addCommasToNumber(fixedToDecimal(coins, 2, true))}
                        </Text>
                    </View>
                    <View style={styles.Divider} />
                    <Text style={[styles.CoinsText, styles.PrizeToClaimText]}>
                        {translate('personalisedTarget.prizeToBeClaimed')}
                    </Text>
                    <View>
                        {
                            rcc ? 
                            <View style={styles.NotStartedPrizeContainer}>
                                <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                                <Text style={styles.PrizeText}>
                                    {`${rcc.toString().length <= 3 ? rcc : addKLCToNumber(rcc)} Real Cash Commission`}
                                </Text>
                            </View> : null
                        }
                        {
                            rcb ? 
                            <View style={styles.NotStartedPrizeContainer}>
                                <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                                <Text style={styles.PrizeText}>
                                    {`${rcb.toString().length <= 3 ? rcb :  addKLCToNumber(rcb)} Real Cash Bonus`}
                                </Text>
                            </View> : null
                        }
                        {
                            tournament ? 
                            <View style={styles.NotStartedPrizeContainer}>
                                <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={styles.MoneyIcon} />
                                <Text numberOfLines={1} style={styles.PrizeText}>
                                    {`TICKET: ${tournament}`}
                                </Text>
                            </View> : null
                        }
                        {
                            commission ? 
                            <View style={styles.NotStartedPrizeContainer}>
                                <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                                <Text style={styles.PrizeText}>
                                    {`${commission.toString().length <= 3 ? commission : addKLCToNumber(commission)} Commission`}
                                </Text>
                            </View> : null
                        }
                    </View>
                </View>
                <View style={styles.FooterContainer}>
                    <Text style={styles.ClaimAlertText}>
                        {translate('personalisedTarget.claimAlert')}
                    </Text>
                    <View style={styles.FooterButtonContainer}>
                        <CustomTouchableOpacity onPress={closeModal} style={styles.CancelButton}>
                            <Text style={styles.CancelText}>
                                {translate('pokerTable.cancel')}
                            </Text>
                        </CustomTouchableOpacity>
                        <View style={styles.Separator} />
                        <CustomTouchableOpacity onPress={handleClaim} style={styles.ClaimButton}>
                            <Text style={styles.ClaimText}>
                                {translate('personalisedTarget.claimMilestoneText')}
                            </Text>
                        </CustomTouchableOpacity>
                    </View>
                </View>
            </CustomImageBackground>
        </SwipeModal>
    )
})
