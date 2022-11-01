import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { images } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import Trophy from '../../assets/trophy.svg'

import { makeStyles } from './personalised-target-summary-recent-claims-header.styles'

export const PersonalisedTargetRecentClaimHeader = ({ showMainTitle = true }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.Container}>
      {showMainTitle ? (
        <View style={styles.TitleContentContainer}>
          <View style={styles.TitleContainer}>
            <CustomImage source={images.recent_claim_target_icon} style={styles.HeaderImage} />
            <CustomText style={styles.HeaderTitle}>{translate('personalisedTarget.recentClaims')}</CustomText>
          </View>
        </View>
      ) : null}
      <View style={styles.Header}>
        <View style={styles.LeftContainer}>
          <Trophy width={12} height={13} />
          <CustomText style={styles.Heading}>{translate('personalisedTarget.completedTarget')}</CustomText>
        </View>
        <View style={styles.RightContainer}>
          <CustomImage source={images.image_money} style={styles.ImageIcon} />
          <CustomText style={styles.Heading}>{translate('personalisedTarget.prize')}</CustomText>
        </View>
      </View>
    </View>
  )
}
