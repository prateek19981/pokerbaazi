import { getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomImage, CustomText, CustomView, ReanimatedCarousel } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './highlights.styles'

interface IPoyLbItem {
  imageUri: string
}
interface HighlightsProps {
  title: string
  poyLb: IPoyLbItem[]
}

export const Highlights: React.FC<HighlightsProps> = ({ title, poyLb }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const renderItem = ({ item, index }: { item: IPoyLbItem; index: number }): React.JSX.Element => (
    <CustomView style={styles.BannerContainer} key={index}>
      <CustomImage resizeMode={'contain'} style={styles.BannerStyle} source={{ uri: item?.imageUri }} />
    </CustomView>
  )
  const carousalConfig = {
    parallaxScrollingOffset: 120,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 0.9
  }

  return (
    <CustomView style={styles.Highlights}>
      <CustomView style={styles.HighlightsRow}>
        <CustomImage style={[styles.HighlightsForward, styles.RotateImg]} source={getImage('poy_leaderboard_forward')} />
        <CustomImage style={styles.StarStyle} source={getImage('poy_leaderboard_star')} />
        <CustomText style={styles.HighlightsText}>{title}</CustomText>
        <CustomImage style={[styles.StarStyle, styles.MarginRightIcon]} source={getImage('poy_leaderboard_star')} />
        <CustomImage style={styles.HighlightsForward} source={getImage('poy_leaderboard_forward')} />
      </CustomView>

      <ReanimatedCarousel
        height={(346 / 260) * (Device.screenWidth - 120)}
        loop={true}
        autoPlayInterval={2000}
        width={Device.screenWidth}
        autoPlay={true}
        enabled
        data={poyLb}
        renderItem={renderItem}
        vertical={false}
        mode={'parallax'}
        modeConfig={carousalConfig}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
      />
    </CustomView>
  )
}
