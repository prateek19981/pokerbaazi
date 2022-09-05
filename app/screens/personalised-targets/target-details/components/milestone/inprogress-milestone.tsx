import React from 'react';
import {View, Text} from 'react-native'

import { images } from '@utils';
import { CustomImage } from '@components';
import { ProgressBar } from '../../../components/progress-bar';
import { styles } from './milestone.styles';

export const InprogressMilestone = () => (
    <View style={styles.InProgressContainer}>
        <View style={styles.InProgressAbsoluteContainer}/>
        <View style={styles.InProgressTooltipPoint}/>
        <View style={styles.Container}>
            <Text style={styles.MilestoneTitle}>1ST MILESTONE</Text>
            <Text style={styles.TargetCompletedText}>
                Target completed. Claim the prize
            </Text>
            <View style={styles.InProgressPrizeContainer}>
                <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                <Text style={styles.PrizeText}>
                    2K Real Cash Commission
                </Text>
            </View>
            <View style={styles.ProgressContainer}>
                <ProgressBar progressPercentage={30} />
                <View style={styles.ProgressContentContainer}>
                    <Text style={styles.EarnText}>
                        40% completed. Earn 
                    </Text>
                    <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                    <Text style={styles.InProgressMoreCoinText}>
                        20,000 more coins to win prize.
                    </Text>
                </View>
            </View>
        </View>
        <View style={styles.InProgressBottomCutView} />
    </View>
)