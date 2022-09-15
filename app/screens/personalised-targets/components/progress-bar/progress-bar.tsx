import React from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { colors } from '@theme';
import { CustomImage } from '@components';
import { images } from '@utils';
import {styles} from './progress-bar.styles'

const PROGRESS_BAR_WIDTH = 260

type ProgressBarProps = {
    progressPercentage: number
    progressBackgroundColor?: string
}

export const ProgressBar = (props: ProgressBarProps) => {
    const {progressPercentage = 0, progressBackgroundColor} = props

    const ProgressIndicator = () => (
        <View style={[styles.ProgressIndicator, {left: (progressPercentage * PROGRESS_BAR_WIDTH) /100 - 10}]}>
            <View style={styles.ProgressCoin} />
            <View style={styles.CoinShadowContainer}>
                <CustomImage source={images['milestone_coin_shadow']} style={styles.CoinShadow} />
            </View>
        </View>
    )

    return(
        <View>
            {
                progressPercentage < 100 ? 
                <ProgressIndicator /> : null
            }
            <LinearGradient 
            colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]} 
            style={[styles.Progress, {width: (progressPercentage * PROGRESS_BAR_WIDTH) /100}]} 
            />
            <View style={[
                styles.Container, 
                {width: PROGRESS_BAR_WIDTH}, 
                progressBackgroundColor ? {backgroundColor: progressBackgroundColor}: {}
            ]} />
        </View>
    )
}