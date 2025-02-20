import React from 'react'
import { winnersConfig } from '../../../Config/winners-config'
import { CustomFastText, CustomImage, CustomImageBackground, CustomView } from '@components'
import { styles } from '../winners-carousel.styles'

interface StatsItem {
  title: string
  subtitle: string
}

// Define props for StatsCard
interface StatsCardProps {
  id: string
  row1: number
  row2: number
  data: StatsItem[]
}

// Define props for StatsInnerCard
interface StatsInnerCardProps {
  title: string
  subTitle: string
}

export const StatsInnerCard: React.FC<StatsInnerCardProps> = ({ title, subTitle }) => {
  const {
    WinnerScreen: {
      carousel: {
        statsCard: { cardBackgroundColor, cardBorderColor, titleTextColor, subTitleTextColor }
      }
    }
  } = winnersConfig
  return (
    <CustomView style={[styles.StatsInnerCard, { backgroundColor: cardBackgroundColor, borderColor: cardBorderColor }]}>
      <CustomFastText style={[styles.statsTitle, { color: titleTextColor }]}>{title}</CustomFastText>
      <CustomFastText style={[styles.StatsSubtitle, { color: subTitleTextColor }]}>{subTitle}</CustomFastText>
    </CustomView>
  )
}

export const StatsCard: React.FC<StatsCardProps> = ({ row1 = 1, row2 = 3, data }) => {
  const {
    WinnerScreen: {
      carousel: { cardBackgroundImage, lastCardAvatarImage }
    }
  } = winnersConfig

  return (
    <CustomView style={styles.CarouselCard}>
      <CustomImageBackground resizeMode="stretch" style={styles.StatsCardBackground} source={{ uri: cardBackgroundImage }}>
        <CustomView style={styles.LastItemAvatar}>
          <CustomImage source={{ uri: lastCardAvatarImage }} style={styles.LastItemAvatarImage} />
        </CustomView>

        <CustomView style={styles.StatsRowsContainer}>
          {/* Row 1 */}
          <CustomView style={styles.StatsRowContainer}>
            {data.slice(0, row1).map((item, index) => (
              <StatsInnerCard key={`row1-${index}`} title={item.title} subTitle={item.subtitle} />
            ))}
          </CustomView>

          {/* Row 2 */}
          <CustomView style={styles.StatsRowContainer}>
            {data.slice(row1, row1 + row2).map((item, index) => (
              <StatsInnerCard key={`row2-${index}`} title={item.title} subTitle={item.subtitle} />
            ))}
          </CustomView>
        </CustomView>
      </CustomImageBackground>
    </CustomView>
  )
}
