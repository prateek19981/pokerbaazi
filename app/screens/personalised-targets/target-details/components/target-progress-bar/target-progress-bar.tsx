import React from 'react'
import {View} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { CustomImage, CustomImageBackground } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import {styles} from './target-progress-bar.styles'

type ProgressBarProps = {
    progressBarHeight: number
    lastMilestoneHeight: number
}

export const TargetProgressBar = (props: ProgressBarProps) => {
    const {progressBarHeight = 0, lastMilestoneHeight = 0,} = props    

    const Progress = () => (
        <LinearGradient colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]} 
        style={styles.ProgressAchieved} />
    )

    const ProgressIndicator = () => (
        <View style={{
            top: 90 + 45,
            position: 'absolute',
            zIndex: -1,
            left: 17 + 10 - 7,
            width: 27,
            height: 27,
            borderRadius: 10,
        }}>
            <CustomImage resizeMode={'contain'} source={images['progress_coin']} style={styles.ProgressCoin} />
        </View>
    )
    
    return(
        <View style={styles.Container}>
            <CustomImageBackground source={images['progress_head']} style={styles.ProgressHead} >
                <CustomImage resizeMode={'contain'} source={images['image_avatar_9']} style={styles.UserAvatar} />
            </CustomImageBackground>
            <Progress />
            <ProgressIndicator />
            <LinearGradient colors={[colors.palette.blue0C5, colors.palette.blue153]} style={[styles.ProgressRemaining, {
                height: progressBarHeight - (lastMilestoneHeight*2)/3,
            }]} />
        </View>
    )
}