import React from 'react'
import { CustomImageBackground, CustomImage, CustomText, CustomTouchableOpacity, CustomLinearGradient, CustomView, CustomFastText, CustomLottieView } from '@components'
import { styles } from './nps-stories-list-thumbnail-styles'
import { images } from '@utils'
import { colors } from '@theme'
import { Lotties } from '@assets'

type shortsItem = {
  videoDuration: string
  title: string
  thumbnailUrl: string
}

interface NpsStoriesListThumbnailProps {
  shortsData: shortsItem
  onPress: () => void
  isFromNpsHome?: boolean
}

export const NpsStoriesListThumbnail = (props: NpsStoriesListThumbnailProps) => {
  const { shortsData, onPress, isFromNpsHome } = props
  const shortDuratio = shortsData?.videoDuration
  const testID = `player-stories-video-${shortsData?.id}`

  return (
    <CustomTouchableOpacity style={isFromNpsHome ? styles.HomeScreenContainer : styles.Container} onPress={onPress} testID={testID}>
      {shortsData?.isNew ? <CustomLottieView resizeMode={'contain'} autoPlay={true} loop={false} style={styles.Lottie} source={Lotties.PokerTvNewTag} /> : null}
      <CustomImageBackground
        source={{ uri: shortsData?.thumbnailUrl }}
        style={styles.ImageCover}
        imageStyle={styles.BannerImageStyle}
      >
        <CustomLinearGradient
          colors={[colors.palette.blackTransparent, colors.palette.blackR50, colors.palette.black1619]}
          style={styles.TitleContainer}
        >
          <CustomView style={styles.TimeIconParent}>
            <CustomImage style={styles.PlayIcon} source={images.play_icon} />
            {shortDuratio && (
              <CustomView style={styles.TimeTextParent}>
                <CustomFastText style={styles.TimeText}>{shortDuratio}</CustomFastText>
              </CustomView>
            )}
          </CustomView>
        </CustomLinearGradient>
      </CustomImageBackground>
      <CustomText style={styles.Title} numberOfLines={2} ellipsizeMode="tail">
        {shortsData.title}
      </CustomText>
    </CustomTouchableOpacity>
  )
}
