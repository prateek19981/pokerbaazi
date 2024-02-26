import React from 'react'
import { CustomImageBackground, CustomImage, CustomText, CustomTouchableOpacity, CustomLinearGradient } from '@components'
import { styles } from './poker-tv-shorts-thumbnail.styles'
import { images } from '@utils'
import { ViewStyle } from 'react-native'
import { colors } from '@theme'

type shortsItem = {
  title: string
  thumbnailUrl: string
}

interface PokerTvShortsThumbnailProps {
  shortsData: shortsItem
  onPress: () => void
  containerStyle?: ViewStyle
  imageCoverStyle?: ViewStyle
}

export const PokerTvShortsThumbnail = (props: PokerTvShortsThumbnailProps) => {
  const { shortsData, onPress, containerStyle, imageCoverStyle } = props

  return (
    <CustomTouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress}>
      <CustomImageBackground
        source={{ uri: shortsData?.thumbnailUrl }}
        style={[styles.ImageCover, imageCoverStyle]}
        imageStyle={styles.BannerImageStyle}
      >
        <CustomImage style={styles.PlayIcon} source={images.play_icon} />
        <CustomLinearGradient
          colors={[colors.palette.blackTransparent, colors.palette.blackR50, colors.palette.black1619]}
          style={styles.TitleContainer}
        >
          <CustomText style={styles.Title} numberOfLines={2} ellipsizeMode="tail">
            {shortsData.title}
          </CustomText>
        </CustomLinearGradient>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
