import React from 'react'
import {View} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { CustomImage } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import {styles} from './target-progress-bar.styles'

type ProgressBarProps = {
    progressBarHeight: number
    lastMilestoneHeight: number
    eligibleCoins: number
    lastMilestone: {[key: string]: string | null | number}
}

export const TargetProgressBar = (props: ProgressBarProps) => {
    const {progressBarHeight = 0, lastMilestoneHeight = 0, eligibleCoins = 0, lastMilestone={}} = props   
    const {coins: maxCoinsToAchieve = 0} : any = lastMilestone
    const progress = eligibleCoins < maxCoinsToAchieve ? (eligibleCoins * 100)/maxCoinsToAchieve : 100
    const progressGradientHeight = (Math.round(progress) * progressBarHeight) / 100

    const Progress = () => (
        <LinearGradient colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]} 
        style={[
            {
                height: progressGradientHeight - lastMilestoneHeight + 18,
                position: 'absolute',
                width: 8,
                zIndex: -1,
                top: 0,
                left: 17 ,
            }
        ]} />
    )

    const ProgressIndicator = () => (
        <View style={{
            top: progressGradientHeight - lastMilestoneHeight + 18,
            position: 'absolute',
            left: 17,
            width: 10,
            height: 10,
            borderRadius: 5,
        }}>
            <CustomImage resizeMode={'contain'} source={images['progress_coin']} style={styles.ProgressCoin} />
        </View>
    )
    
    return(
        <View style={styles.Container}>
            <View>
                {progress <100 && <ProgressIndicator />}
                <Progress />
                <LinearGradient colors={[colors.palette.blue0C5, colors.palette.blue153]} style={[styles.ProgressRemaining, {
                    height: progressBarHeight - lastMilestoneHeight + 18,
                }]} />
            </View>
        </View>
    )
}