import { CustomImage } from '@components'
import { images } from '@utils'
import React from 'react'
import { View, Text } from 'react-native'
import Trophy from '../../assets/trophy.svg'

import { styles } from './recent-claims-header.styles'

export const RecentClaimHeader = () => {
  return (
        <View style={styles.Container}>
            <View style={styles.TitleContentContainer}>
                <View style={styles.TitleContainer}>
                    <CustomImage source={images['recent_claim_target_icon']} style={styles.HeaderImage} />
                    <Text style={styles.HeaderTitle}>Recent Claims</Text>
                </View>
            </View>
            <View style={styles.Header}>
                <View style={styles.LeftContainer}>
                <Trophy width={12} height={13} />
                <Text style={styles.Heading}>Completed Target</Text>
                </View>
                <View style={styles.RightContainer}>
                <CustomImage source={images['image_money']} style={styles.ImageIcon} />
                <Text style={styles.Heading}>Prize</Text>
                </View>
                </View>
        </View>
  )
}
