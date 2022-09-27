import React from 'react'
import { View, Text } from 'react-native'
import Trophy from '../../assets/trophy.svg'

import { CustomImage } from '@components'
import { images } from '@utils'
import { makeStyles } from './recent-claims-header.styles'
import { translate } from '@translate'
import { useTheme } from '@theme'

export const RecentClaimHeader = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
        <View style={styles.Container}>
            <View style={styles.TitleContentContainer}>
                <View style={styles.TitleContainer}>
                    <CustomImage source={images['recent_claim_target_icon']} style={styles.HeaderImage} />
                    <Text style={styles.HeaderTitle}>{translate('personalisedTarget.recentClaims')}</Text>
                </View>
            </View>
            <View style={styles.Header}>
                <View style={styles.LeftContainer}>
                    <Trophy width={12} height={13} />
                    <Text style={styles.Heading}>{translate('personalisedTarget.completedTarget')}</Text>
                </View>
                <View style={styles.RightContainer}>
                    <CustomImage source={images['image_money']} style={styles.ImageIcon} />
                    <Text style={styles.Heading}>Prize</Text>
                </View>
            </View>
        </View>
  )
}
