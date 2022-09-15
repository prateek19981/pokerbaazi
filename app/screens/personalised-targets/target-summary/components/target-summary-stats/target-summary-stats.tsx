import React, { useRef, useState } from 'react'
import { View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { addCommasToNumber, images } from '@utils'
import { OverallStats } from './overall-stats/overall-stats'
import { styles } from './target-summary-stats.styles'
import { translate } from '@translate'

type TargetSummaryStatsProps = {
    totalWinningAmount: number
}

export const TargetSummaryStats = (props: TargetSummaryStatsProps) => {
    const { totalWinningAmount = 0 } = props

    const navigation = useNavigation()

    const [showStats, setShowStats] = useState(false)

    const handleWinningPress = () => {
        setShowStats(!showStats)
    }

    const checkCoinEarnedPress = useRef(() => {
        navigation.navigate('CashierCoinsEnquiry')
    }).current

    return (
        <View style={styles.Container}>
            <View style={styles.ContentContainer}>
                <CustomImage resizeMode={'contain'} source={images['target_icon']} style={styles.TargetIcon} />
                <View style={styles.InnerContainer}>
                    <Text style={styles.TotalWinningAmount}>
                        {`₹ ${addCommasToNumber(totalWinningAmount)}`}
                    </Text>
                    <CustomTouchableOpacity disabled={!totalWinningAmount} onPress={handleWinningPress} style={styles.TotalWiningsButton}>
                        <Text style={styles.TotalWiningsText}>
                            {translate('personalisedTarget.totalWinings')}
                        </Text>
                        {
                            totalWinningAmount ?
                                <CustomImage
                                    resizeMode={'contain'}
                                    source={images['thin_arrow_down']}
                                    style={[styles.ArrowDown, { transform: [{ rotate: showStats ? '180deg' : '0deg' }] }]} />
                                :
                                null
                        }
                    </CustomTouchableOpacity>
                    <CustomTouchableOpacity onPress={checkCoinEarnedPress} style={styles.CheckCoinsEarnedButton}>
                        <Text style={styles.CheckCoinsEarnedText}>
                            {translate('personalisedTarget.checkCoinsEarned')}
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.ArrowDownDefault} />
                    </CustomTouchableOpacity>
                </View>
            </View>
            {
                showStats && <OverallStats />
            }
        </View>
    )
}