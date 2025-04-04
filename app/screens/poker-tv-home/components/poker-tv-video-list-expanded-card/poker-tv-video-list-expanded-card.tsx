import { Lotties, SVGS } from '@assets'
import {
  CustomTouchableOpacity,
  CustomView,
  CustomLottieView,
  CustomImage,
  CustomFastText,
  CustomText,
  CustomLinearGradient
} from '@components'
import React, { memo } from 'react'
import { ViewProps } from 'react-native'
import { styles, WIDTH_SCALE } from './poker-tv-video-list-expanded-card.styles'
import { palette } from '@theme'

interface PokerTvVideoListExpandedCardProps {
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

export const PokerTvVideoListExpandedCard: React.FC<PokerTvVideoListExpandedCardProps> = (props) => {
  const { isNew, description, duration, onPress, thumbnailUrl, title, progress, showProgress = false } = props
  return (
    <CustomTouchableOpacity style={styles.CardContainer} onPress={onPress && onPress}>
      {isNew ? <CustomLottieView autoPlay={true} loop={false} style={styles.Lottie} source={Lotties.PokerTvNewTag} /> : null}
      <CustomView style={styles.ThumbnailContainer}>
        <CustomImage resizeMode='cover' style={styles.Thumbnail} source={{ uri: thumbnailUrl }} />
        <CustomLinearGradient
          colors={[palette.blackTransparent, palette.black00]}
          style={styles.Gradient}
        />
        <Progress showProgress={showProgress} progressValue={progress} />
        <CustomView style={styles.PlayContainer}>
          <SVGS.TvPlay width={32 * WIDTH_SCALE} height={32 * WIDTH_SCALE} />
        </CustomView>
      </CustomView>
      <CustomView style={styles.TitleContainer}>
        <CustomText numberOfLines={1} style={styles.TitleText}>
          {title}
        </CustomText>
        <CustomText style={styles.DurationText}>{duration}</CustomText>
      </CustomView>

      <CustomFastText numberOfLines={2} style={styles.DescriptionText}>
        {description}
      </CustomFastText>
    </CustomTouchableOpacity>
  )
}
