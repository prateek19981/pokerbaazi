import React from 'react';
import {View, Text} from 'react-native'

import { images } from '@utils';
import { CustomImage, CustomTouchableOpacity } from '@components';
import {styles} from './milestone.styles'

export const CompletedMilestone = () => (
    <View style={styles.CompletedContainer}>
        <View style={styles.CompletedAbsoluteContainer}/>
        <View style={styles.CompletedTooltipPoint}/>
        <View style={styles.CompletedContentContainer}>
            <View>
                <Text style={styles.MilestoneTitle}>1ST MILESTONE</Text>
                <Text style={styles.TargetCompletedText}>
                    Target completed. Claim the prize
                </Text>
                <View style={styles.CompletedPrizeContainer}>
                    <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                    <Text style={styles.PrizeText}>
                        2K Real Cash Commission
                    </Text>
                </View>
            </View>
            <View style={styles.ClaimContainer}>
                <Text style={styles.ClaimedText}>
                    CLAIMED: 3
                </Text>
                <CustomTouchableOpacity style={styles.ClaimButton}>
                    <View style={styles.ClaimCutView} />
                    <Text style={styles.ClaimText}>
                        CLAIM
                    </Text>
                </CustomTouchableOpacity>
            </View>
        </View>
        <View style={styles.CompletedBottomCutView} />
    </View>
)