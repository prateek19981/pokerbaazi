import React, { useRef, memo } from 'react'
import { ActivityIndicator, Image, View, ViewProps } from 'react-native'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './video-component.styles'
import LinearGradient from 'react-native-linear-gradient'
import { images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  OverlayProps,
  PlayIconCenterProps,
  VideoComponentProps,
  DescriptionRightComponentProps,
  ProgressProps,
  ShareVideoProps,
  VideoComponentType,
  LoadingIconProps,
} from './video-component.props'

const ShareVideo = memo((props: ShareVideoProps) => {
  return props?.showShare ? (
    <CustomTouchableOpacity style={styles.ShareContainer} onPress={props?.onShare}>
      <Image source={images.share_icon} resizeMode="cover" style={styles.PlayImage} />
    </CustomTouchableOpacity>
  ) : (
    <></>
  )
})

const Progress = memo((props: ProgressProps) => {
  const { progressValue = 0, showProgress = false } = props
  const progressWidth = {
    width: `${progressValue}%`,
  } as ViewProps

  if (!showProgress && !progressValue) { return <></> }
  return (
    <View style={styles.TotalProgress}>
      <View style={[styles.CurrentProgress, progressWidth]} />
    </View>
  )
})

const DescriptionRightComponent = memo((props: DescriptionRightComponentProps) => {
  return props?.duration ? (
    <CustomText style={styles.DurationStyle}>{props.duration}</CustomText>
  ) : props?.showLive ? (
    <CustomText style={styles.LiveStyle}>{translate('pokerTv.live')}</CustomText>
  ) : props?.numberOfVideos ? (
    <View style={styles.SeriesNumberContainer}>
      <CustomImage source={images.series_icon} style={styles.SeriesIcon} />
      <CustomText style={styles.DurationStyle}>{props.numberOfVideos}</CustomText>
    </View>
  ) : (
    <></>
  )
})

const PlayIconCenter = memo((props: PlayIconCenterProps) => {
  return props?.show ? (
    <CustomView style={styles.PlayIconTouchableContainer} >
      <Image source={images.play_icon} resizeMode="cover" style={styles.PlayImage} />
    </CustomView>
  ) : (
    <></>
  )
})

const LoadingIcon = memo((props : LoadingIconProps) => {
  return props?.show ? (
    <CustomView style={styles.PlayIconTouchableContainer} >
      <ActivityIndicator color={colors.palette.white} size={'large'} />
    </CustomView>
  ) : (
    <></>
  )
})

const Overlay = (props: OverlayProps) => {
  const {
    title = '',
    thumbnail,
    duration = '',
    numberOfVideos = '',
    showLoadingIndicator = false,
    showPlayIcon = false,
    showLiveIcon = false,
    progress = 0,
    showProgress = false,
    showShare = false,
    overlayPressOpacity,
    onShare = () => {},
    onOverlayPress = null,
    titleStyle = {}
  } = props

  return (
    <CustomTouchableOpacity activeOpacity={overlayPressOpacity} style={styles.AbsoluteFillObject} onPress={onOverlayPress && onOverlayPress}>
      <Image source={thumbnail} resizeMode="stretch" style={styles.ThumbnailImage} />
      <LinearGradient colors={[colors.palette.blackTransparent, colors.palette.grey0A, colors.palette.black1619]} style={styles.GradientBackground} />
      <PlayIconCenter show={showPlayIcon}/>
      <LoadingIcon show={showLoadingIndicator}/>
      <View style={styles.OverlayDescriptionContainer}>
        <CustomText numberOfLines={2} ellipsizeMode="tail" style={[styles.TitleStyle, titleStyle]}>
          {title}
        </CustomText>
        <DescriptionRightComponent duration={duration} numberOfVideos={numberOfVideos} showLive={showLiveIcon} />
      </View>
      <Progress showProgress={showProgress} progressValue={progress} />
      <ShareVideo showShare={showShare} onShare={onShare} />
    </CustomTouchableOpacity>
  )
}

export const VideoComponent = (props: VideoComponentProps) => {
  const { PlayerComponent = <></>, type, showOverlay = true, plotlineTestId = '' } = props
  const ContainerStyle = useRef((type: VideoComponentType) => {
    switch (type) {
      case 'carousel':
        return styles.CarouselContainer
      case 'sub-series':
        return styles.SubSeriesContainer
      case 'shorts-list':
        return styles.ShortsContainer
      case 'shorts-playing':
        return styles.ShortsPlayingContainer
      case 'videos-horizontal-list':
        return styles.VideoContainer
      case 'videos-vertical-list' :
        props.overlay.titleStyle = styles.BoldTitleStyle
        return styles.VideoVerticalContainer
      default:
        return styles.CarouselContainer
    }
  }).current

  return (
    <View testID={plotlineTestId} style={ContainerStyle(type)}>
      {PlayerComponent}
      {showOverlay ? <Overlay {...props.overlay} /> : <></>}
    </View>
  )
}
