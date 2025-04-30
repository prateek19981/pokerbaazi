import React from 'react'
import { CustomImageBackground, CustomText, CustomTouchableOpacity, CustomLottieView, CustomView } from '@components'
import { styles } from './poker-tv-shorts-list-card.styles'
import { Lotties, SVGS } from '@assets'

type ShortsItem = {
  id: number
  tags?: []
  youtube_id:  string
  url:  string
  thumbnailUrl: string
  title:  string
  hosting:  string
  description?:  string
  videoDuration?: number
  isNew: boolean
}

interface PokerTvShortsListCardProps {
  shortsData: ShortsItem
  onPress: () => void
  isFromNpsHome?: boolean
}

export const PokerTvShortsListCard: React.FC<PokerTvShortsListCardProps> = (props) => {
  const { shortsData, onPress, isFromNpsHome } = props
  const shortDuration = shortsData?.videoDuration
  const testID = `player-stories-video-${shortsData?.id}`

  return (
    <CustomTouchableOpacity style={isFromNpsHome ? styles.HomeScreenContainer : styles.Container} onPress={onPress} testID={testID}>
      {shortsData?.isNew ? <CustomLottieView resizeMode={'contain'} autoPlay={true} loop={false} style={styles.Lottie} source={Lotties.PokerTvNewTag} /> : null}
      <CustomImageBackground
        source={{ uri: shortsData?.thumbnailUrl }}
        style={styles.ImageCover}
        imageStyle={styles.BannerImageStyle}
      >
        <CustomView style={styles.TitleContainer}>
          <SVGS.TvPlay style={styles.PlayIcon} height={32} width={32} />
        </CustomView>
      </CustomImageBackground>
      {shortsData?.title && <CustomText style={styles.Title} numberOfLines={2} ellipsizeMode="tail">
        {shortsData?.title}
      </CustomText>}
      {shortDuration && <CustomText style={styles.TimeText} numberOfLines={2} ellipsizeMode="tail">
        {shortDuration}
      </CustomText>}
    </CustomTouchableOpacity>
  )
}
