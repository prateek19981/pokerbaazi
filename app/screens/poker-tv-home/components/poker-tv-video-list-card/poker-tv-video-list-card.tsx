import { Lotties, SVGS } from '@assets'
import {
  CustomTouchableOpacity,
  CustomView,
  CustomLottieView,
  CustomImage,
  CustomFastText
} from '@components'
import React, { memo } from 'react'
import { ViewProps } from 'react-native'
import { styles, WIDTH_SCALE } from './poker-tv-video-list-card.styles'

interface PokerTvVideoListCardProps {
  isNew: boolean
  progress?: number
  thumbnailUrl: string
  title: string
  description: string
  duration: string
  onPress?: FunctionType
  showProgress: boolean
}
interface ProgressProps {
  progressValue?: number
  showProgress: boolean
}

/** Accqurires width of parent component , height is 4 */
const Progress: React.FC<ProgressProps> = memo(({ progressValue = 0, showProgress = false }) => {
  const progressWidth = {
    width: `${progressValue}%`
  } as ViewProps
  if (!showProgress || !progressValue) {
    return <></>
  }
  return (
    <CustomView style={styles.TotalProgress}>
      <CustomView style={[styles.CurrentProgress, progressWidth]} />
    </CustomView>
  )
})

export const PokerTvVideoListCard: React.FC<PokerTvVideoListCardProps> = (props) => {
  const { isNew, description, duration, onPress, thumbnailUrl, title, progress, showProgress = false } = props
  return (
    <CustomTouchableOpacity style={styles.CardContainer} onPress={onPress && onPress}>
      {isNew ? <CustomLottieView autoPlay={true} loop={false} style={styles.Lottie} source={Lotties.PokerTvNewTag} /> : null}

      <CustomView style={styles.ThumbnailTitleContainer}>
        <CustomView style={styles.ThumbnailContainer}>
          <CustomImage style={styles.Thumbnail} source={{ uri: thumbnailUrl }} />
          <Progress showProgress={showProgress} progressValue={progress} />
          <CustomView style={styles.PlayContainer}>
            <SVGS.TvPlay width={24 * WIDTH_SCALE} height={24 * WIDTH_SCALE} />
          </CustomView>
        </CustomView>
        <CustomView style={styles.TitleContainer}>
          <CustomFastText style={styles.TitleText}>{title}</CustomFastText>
          <CustomFastText style={styles.DurationText}>{duration}</CustomFastText>
        </CustomView>
      </CustomView>

      {description && <CustomFastText numberOfLines={2} style={styles.DescriptionText}>
        {description}
      </CustomFastText>}
    </CustomTouchableOpacity>
  )
}
