import React from 'react';
import {View, Text} from 'react-native'

import { images } from '@utils';
import { CustomImage } from '@components';
import {styles} from './milestone.styles'

export const NotStartedMilestone = () => (
    <View style={styles.NotStartedContainer}>
        <View style={styles.NotStartedAbsoluteContainer}/>
        <View style={styles.NotStartedTooltipPoint}/>
        <View style={styles.Container}>
            <Text style={styles.MilestoneTitle}>1ST MILESTONE</Text>
            <Text style={styles.TargetCompletedText}>
                Target completed. Claim the prize
            </Text>
            <View style={styles.NotStartedPrizeContainer}>
                <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                <Text style={styles.PrizeText}>
                    2K Real Cash Commission
                </Text>
            </View>
        </View>
        <View style={styles.NotStartedBottomCutView} />
    </View>
)