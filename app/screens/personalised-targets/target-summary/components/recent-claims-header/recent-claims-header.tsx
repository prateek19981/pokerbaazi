import { CustomImage } from '@components'
import { images } from '@utils'
import React from 'react'
import {View, Text} from 'react-native'

import {styles} from './recent-claims-header.styles'

export const RecentClaimHeader = () => {
    return(
        <View style={styles.Container}>
            <View style={styles.TitleContentContainer}>
                <View style={styles.TitleContainer}>
                    <CustomImage source={images['recent_claim_target_icon']} style={styles.HeaderImage} />
                    <Text style={styles.HeaderTitle}>Recent Claims</Text>
                </View>
            </View>
            <View style={styles.LedgerHeaderContainer}>
                <View style={styles.HeaderGameTypeContainer}>
                    <View style={styles.GameTypeContentContainer}>
                        <CustomImage source={images['target_trophy']} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
                        <Text style={styles.LedgerHeaderText}>Completed Target</Text>
                    </View>
                </View>
                <View style={{
                    flex: 0.5,
                    justifyContent: 'center',
                    alignItems: 'flex-start'
                }}>
                    <View style={styles.GameTypeContentContainer}>
                        <CustomImage source={images['milestone_money']} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
                        <Text style={styles.LedgerHeaderText}>Prize</Text>
                    </View>
                </View>
            </View>
            {/* <View style={styles.Divider} /> */}
        </View>
    )
}