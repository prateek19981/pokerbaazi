import React, { useEffect, useState } from 'react'
import {Text, View} from 'react-native'

import { CustomImageBackground, CustomImage } from '@components'
import { colors, fonts } from '@theme'
import { addCommasToNumber, Device, fixedToDecimal, getTimeLeft, images } from '@utils'
import {styles} from './active-target-item.styles'
import { ProgressBar } from '../../../components/progress-bar'
import { ActiveTargetDataType, MilestoneType } from '../../model'

type ActiveTargetProps = {
    targetData: ActiveTargetDataType
}

export const ActiveTargetItem = (props: ActiveTargetProps) => {
    const {targetData} = props
    const {
        totalCoinsConsumed,
        totalCoinsEarned,
        milestones,
        expireOn
    } = targetData
    
    const [milestoneProgress, setMilestoneProgress]  = useState(0)
    const [nextMilestoneData, setNextMilestoneData] = useState<MilestoneType>(null)
    const [coinsLeftToEarn, setCoinsLeftToEarn] = useState(0)

    const getCoinProgress = () => {
        const eligibleCoins = totalCoinsEarned - totalCoinsConsumed;
        let tempMilestoneProgress = 0, tempCoinsLeftToEarn = 0
        const getNextMilestoneData = eligibleCoins ? milestones.find(item => item.coins > eligibleCoins) || milestones[milestones.length - 1] : null
        if(getNextMilestoneData?.coins) {
            const {coins = 0} = getNextMilestoneData
            tempMilestoneProgress = coins ? (100 * eligibleCoins)/coins : 0
            tempCoinsLeftToEarn = coins - eligibleCoins
        }
        setNextMilestoneData(getNextMilestoneData)
        setMilestoneProgress(tempMilestoneProgress < 100 ? tempMilestoneProgress : 100)
        setCoinsLeftToEarn(tempCoinsLeftToEarn)
    }

    useEffect(() => {
        if(totalCoinsConsumed && totalCoinsEarned) {
            getCoinProgress()
        }
    }, [targetData])

    const getTargetHoodHeight: number = nextMilestoneData && Object.keys(nextMilestoneData.prizes).filter(item => !!nextMilestoneData.prizes[item]).length > 1 ? 124 + 30 : 124

    const PrizeView = ({appendType, value}) => (
        <View style={{
            marginTop: 4,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
            width: 36 + 6 + 160,
            alignSelf: 'center',
        }}>
            <CustomImage
            resizeMode={'contain'}
            source={images[appendType === 'tournament' ? 'image_prize_ticket_icon' : 'milestone_money']}
            style={{
                width: 36,
                height: 26
            }} />
            <Text numberOfLines={1} style={{
                fontSize: 20,
                lineHeight: 24,
                color: colors.palette.white,
                fontFamily: fonts.semibold,
                marginLeft: 6,
                textAlign: 'center',
                maxWidth: 160
            }}>
                { appendType !== 'tournament' ? `₹${addCommasToNumber(value)} ${appendType}` : value}
            </Text>
        </View>
    )

    const getPrizeView = (key: string, value: number | string) => {
        if(key === 'tournament_start_date') {
            return <View />
        }
        if(!value) {
            return <View />
        }
        switch(key) {
            case 'rcc':
                        return <PrizeView appendType={'RCC'} value={value} />
            case 'rcb':
                        return <PrizeView appendType={'RCB'} value={value} />
            case 'tournament':
                        return <PrizeView appendType={'tournament'} value={value} />
            case 'commission':
                        return <PrizeView appendType={'Commission'} value={value} />
            default :
                        return <PrizeView appendType={''} value={value} />
        }
    }

    return(
        <View style={{
            width: Device.screenWidth - 32,
            alignSelf: 'center',
            height: 26 + 83,
            backgroundColor: colors.palette.purple89B,
            borderRadius: 8,
            zIndex: -1,
            marginTop: 40 + 32,
        }}>
            <View style={{
                position: 'absolute',
                bottom: 25,
                zIndex: 1,
                alignSelf: 'center',
            }}>
                <CustomImageBackground resizeMode={'stretch'} source={images['active_target_bg']} style={{
                    width: 270,
                    minHeight: getTargetHoodHeight,
                }}>
                    <View style={{
                        left: -5,
                        top: 8,
                        position: 'absolute'
                    }}>
                        <CustomImage resizeMode={'contain'} source={images['active_target_tag']} style={{
                            width: 76,
                            height: 22.5
                        }} />
                    </View>
                    <View style={{
                        marginTop: 16,
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                        <Text style={{
                            fontSize: 12,
                            lineHeight: 14.4,
                            color: colors.palette.white,
                            textAlign: 'center'
                        }}>
                            EARN & WIN
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={{
                            width: 11,
                            height: 6,
                            transform: [{rotate: '-90deg'}],
                            marginLeft: 4,
                        }} />
                    </View>
                    {
                        nextMilestoneData ?
                            Object.keys(nextMilestoneData.prizes).map((prize, index) => <View key={`prize-view-${prize}-${index}`}>{getPrizeView(prize, nextMilestoneData.prizes[prize])}</View> )
                            :
                            null
                    }
                </CustomImageBackground>
            </View>
            <View style={{
                position: 'absolute',
                bottom: 0,
                zIndex: 2
            }}>
                <CustomImageBackground source={images['active_target_overlay']} style={{
                    width: Device.screenWidth - 32,
                    height: 83,
                }} >
                    <View style={{
                        flexDirection: 'row',
                        bottom: 39,
                        position: 'absolute',
                        width: 267,
                        alignSelf: 'center',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <Text style={{
                            fontSize: 14,
                            fontFamily: fonts.bold,
                            lineHeight: 16.8,
                            color: colors.palette.white,
                        }}>
                            Coins Earned: <Text style={{
                                fontSize: 14,
                                lineHeight: 16
                            }}>{addCommasToNumber(totalCoinsEarned)}</Text>
                        </Text>
                        <Text style={{
                            fontSize: 10,
                            lineHeight: 12,
                            color: colors.palette.blueF4
                        }}>
                            Expiring in <Text style={{
                                fontSize: 12,
                                lineHeight: 16,
                                color: colors.palette.redFFB
                            }}>{getTimeLeft(expireOn)}</Text>
                        </Text>
                    </View>
                    <View style={styles.ProgressContainer}>
                        <ProgressBar progressPercentage={milestoneProgress} />
                        <View style={styles.ProgressContentContainer}>
                            <Text style={styles.EarnText}>
                                {`${fixedToDecimal(milestoneProgress, 0 ,true)}% completed.`}
                            </Text>
                            {
                                milestoneProgress < 100 ? 
                                <View style={{
                                    flexDirection: 'row',
                                    marginLeft: 1
                                }}>
                                    <Text style={styles.EarnText}>Earn</Text>
                                    <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                                    <Text style={styles.InProgressMoreCoinText}>
                                        {`${fixedToDecimal(addCommasToNumber(coinsLeftToEarn), 0 ,true)} more coins to win prize.`}
                                    </Text>
                                </View> : null
                            }
                        </View>
                    </View>
                </CustomImageBackground>
            </View>
        </View>
    )
}
