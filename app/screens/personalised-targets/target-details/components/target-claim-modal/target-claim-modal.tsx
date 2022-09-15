import React, { useRef } from 'react'
import { View, Text } from 'react-native'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, SwipeModal } from '@components'
import { addCommasToNumber, addKLCToNumber, Device, fixedToDecimal, images } from '@utils'
import { styles } from './target-claim-modal.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { colors } from '@theme'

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
            imageStyle={{
                borderRadius: 16,
            }} 
            style={{
                minHeight: 400,
                width: Device.screenWidth - 20,
                alignSelf: 'center',
                alignItems: 'center',
            }} >
                <View style={{
                    marginTop: 20,
                    zIndex: 9
                }}>
                    <CustomImage source={images['target_icon']} style={{
                        width: 182,
                        height: 134,
                    }} />
                </View>
                <View style={{
                    backgroundColor: colors.palette.blue061,
                    minHeight: 178 ,
                    width: '80%',
                    borderRadius: 8,
                    top: -50,
                    zIndex: 1,
                    alignItems: 'center',
                    paddingTop: 29,
                    paddingBottom: 16,
                }}>
                    <Text style={{
                        color: colors.palette.greyE9E,
                        fontSize: 14,
                        lineHeight: 16.8,
                        textAlign: 'center'
                    }}>
                        TOTAL COINS TO BE USED
                    </Text>
                    <View style={styles.TargetCoinContainer}>
                        <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                        <Text style={styles.TargetText}>
                            {addCommasToNumber(fixedToDecimal(coins, 2, true))}
                        </Text>
                    </View>
                    <View style={{
                        width: 50,
                        height: 1,
                        backgroundColor: colors.palette.grey037,
                        alignSelf: 'center',
                        marginVertical: 8
                    }} />
                    <Text style={{
                        color: colors.palette.greyE9E,
                        fontSize: 14,
                        lineHeight: 16.8,
                        textAlign: 'center',
                        marginTop: 9
                    }}>
                        PRIZE TO BE CLAIMED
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
                <View style={{
                    marginTop: 24,
                    top: -50,
                }}>
                    <Text style={{
                        fontSize: 16,
                        lineHeight: 20,
                        color: colors.palette.greyF2,
                        textAlign: 'center'
                    }}>
                        Are you sure, you want to claim?
                    </Text>
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        marginTop: 19,
                    }}>
                        <CustomTouchableOpacity onPress={closeModal} style={{
                            height: 39,
                            paddingHorizontal: 40,
                            borderWidth: 1,
                            borderRadius: 5,
                            borderColor: colors.palette.greyBDB,
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                            <Text style={{
                                fontSize: 16,
                                lineHeight: 19,
                                color: colors.palette.greyBDB,
                            }}>
                                Cancel
                            </Text>
                        </CustomTouchableOpacity>
                        <View style={{
                            width: 24
                        }} />
                        <CustomTouchableOpacity onPress={handleClaim} style={{
                            height: 39,
                            paddingHorizontal: 25,
                            borderRadius: 5,
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor: colors.palette.green22
                        }}>
                            <Text style={{
                                fontSize: 16,
                                lineHeight: 19,
                                color: colors.palette.white
                            }}>
                                Yes, Claim
                            </Text>
                        </CustomTouchableOpacity>
                    </View>
                </View>
            </CustomImageBackground>
        </SwipeModal>
    )
})
