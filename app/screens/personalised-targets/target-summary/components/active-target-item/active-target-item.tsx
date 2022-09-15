import React, { useEffect, useState } from 'react'
import {Text, View} from 'react-native'

import { CustomImageBackground, CustomImage } from '@components'
import { colors, fonts } from '@theme'
import { addCommasToNumber, Device, fixedToDecimal, getTimeLeft, images } from '@utils'
import {styles} from './active-target-item.styles'
import { ProgressBar } from '../../../components/progress-bar'
import { ActiveTargetDataType, MilestoneType } from '../../model'
import { translate } from '@translate'

type ActiveTargetProps = {
    targetData: ActiveTargetDataType
}

enum PRIZE_TYPES {
    RCC = 'rcc',
    RCB = 'rcb',
    TOURNAMENT = 'tournament',
    COMMISSION = 'commission'
}

enum PRIZE_APPEND_TYPES {
    RCC = 'RCC',
    RCB = 'RCB',
    TOURNAMENT = 'Tournament',
    COMMISSION = 'Commission'
}

enum EXCLUDE_PRIZE_TYPE {
    TOURNAMENT_START_DATE = 'tournament_start_date'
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

    const getTargetHoodHeight: number = nextMilestoneData && Object.keys(nextMilestoneData.prizes).filter(item => !!nextMilestoneData.prizes[item]).length > 1 ? 132 + 32 : 132

    const PrizeView = ({appendType, value}) => (
        <View style={styles.PrizeContainer}>
            <CustomImage
            resizeMode={'contain'}
            source={images[appendType === 'tournament' ? 'image_prize_ticket_icon' : 'milestone_money']}
            style={styles.PrizeIcon} />
            <Text numberOfLines={1} style={styles.PrizeText}>
                { appendType !== 'Tournament' ? `₹${addCommasToNumber(value)} ${appendType}` : value}
            </Text>
        </View>
    )

    const getPrizeView = (key: string, value: number | string) => {
        if(key === EXCLUDE_PRIZE_TYPE.TOURNAMENT_START_DATE) {
            return <View />
        }
        if(!value) {
            return <View />
        }
        switch(key) {
            case PRIZE_TYPES.RCC:
                        return <PrizeView appendType={PRIZE_APPEND_TYPES.RCC} value={value} />
            case PRIZE_TYPES.RCB:
                        return <PrizeView appendType={PRIZE_APPEND_TYPES.RCB} value={value} />
            case PRIZE_TYPES.TOURNAMENT:
                        return <PrizeView appendType={PRIZE_APPEND_TYPES.TOURNAMENT} value={value} />
            case PRIZE_TYPES.COMMISSION:
                        return <PrizeView appendType={PRIZE_APPEND_TYPES.COMMISSION} value={value} />
            default :
                        return <PrizeView appendType={''} value={value} />
        }
    }

    return(
        <View style={styles.Container}>
            <View style={styles.HeaderContainer}>
                <CustomImageBackground 
                resizeMode={'stretch'} 
                source={images['active_target_bg']} 
                style={[styles.BgIcon, {minHeight: getTargetHoodHeight}]}>
                    <View style={styles.ActiveTargetTagContainer}>
                        <CustomImage resizeMode={'contain'} source={images['active_target_tag']} style={styles.ActiveTargetTag} />
                    </View>
                    <View style={styles.EarnWinContainer}>
                        <Text style={styles.EarnWinText}>
                            {translate('personalisedTarget.earnAndWin')}
                        </Text>
                        <CustomImage 
                        resizeMode={'contain'} 
                        source={images['thin_arrow_down']} 
                        style={styles.ArrowIcon} />
                    </View>
                    {
                        nextMilestoneData ?
                            Object.keys(nextMilestoneData.prizes).map((prize, index) => <View key={`prize-view-${prize}-${index}`}>{getPrizeView(prize, nextMilestoneData.prizes[prize])}</View> )
                            :
                            null
                    }
                </CustomImageBackground>
            </View>
            <View style={styles.FooterContainer}>
                <CustomImageBackground source={images['active_target_overlay']} style={styles.ActiveTargetOverlay} >
                    <View style={styles.CoinsEarnedContainer}>
                        <Text style={styles.CoinsEarnedText}>
                            Coins Earned: <Text style={styles.TotalCoinsEarned}>{addCommasToNumber(totalCoinsEarned)}</Text>
                        </Text>
                        <Text style={styles.ExpiryText}>
                            Expiring in <Text style={styles.ExpireOn}>{getTimeLeft(expireOn)}</Text>
                        </Text>
                    </View>
                    <View style={styles.ProgressContainer}>
                        <ProgressBar progressPercentage={milestoneProgress} progressBackgroundColor={colors.palette.blue385} />
                        <View style={styles.ProgressContentContainer}>
                            <Text style={styles.EarnText}>
                                {`${fixedToDecimal(milestoneProgress, 0 ,true)}% completed.`}
                            </Text>
                            {
                                milestoneProgress < 100 ? 
                                <View style={styles.MilestoneProgressContainer}>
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
