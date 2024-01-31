import React from 'react'
import { View } from 'react-native'
import { styles } from './leaderboard-carousel-item.styles'
import { LeaderboardCarouselItemProps } from '../../types'
import { CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity, ResizeMode } from '@components'
import { convertNumberToCommasKLC } from '@utils'

export const LeaderboardCarouselItem: React.FC<LeaderboardCarouselItemProps> = ({
  amount,
  duration,
  title,
  description,
  icon,
  isActive,
  onPress,
}) => (
  <CustomShadowedView>
    <CustomTouchableOpacity style={styles.Container} disabled={!isActive} onPress={onPress}>
      {!isActive && (
        <View style={styles.UpcomingTag}>
          <CustomText style={styles.UpcomingText}>UPCOMING</CustomText>
        </View>
      )}
      <View style={styles.LeftContainer}>
        <CustomText style={styles.Amount}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
        <CustomText style={styles.Title}>{title}</CustomText>
        <CustomText style={styles.TimePeriod}>{duration}</CustomText>
        <CustomText style={styles.Description}>{description}</CustomText>
      </View>
      <View style={styles.RightContainer}>
        <CustomImage
          style={isActive ? styles.PromotionImage : styles.PromotionImageUpcoming}
          source={{ uri: icon }}
          resizeMode={ResizeMode.CONTAIN}
        />
        {!isActive && (
          <View style={styles.KnowMore}>
            <CustomText style={styles.KnowMoreText}>Know more</CustomText>
          </View>
        )}
      </View>
    </CustomTouchableOpacity>
  </CustomShadowedView>
)
