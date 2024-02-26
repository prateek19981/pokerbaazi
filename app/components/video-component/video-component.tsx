import React, { memo } from 'react'
import { ActivityIndicator, Image, View, ViewProps } from 'react-native'
import { CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { styles, GRADIENT_COLORS } from './video-component.styles'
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
  OverlayHiddenProps,
} from './video-component.props'

type ViewAllCardType = 'sub-series' | 'videos-horizontal-list' | 'shorts-horizontal-list'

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
  if (!showProgress || !progressValue) { return <></> }
  return (
    <View style={styles.TotalProgress}>
      <View style={[styles.CurrentProgress, progressWidth]} />
    </View>
  )
})

const DescriptionRightComponent = memo((props: DescriptionRightComponentProps) => {
  const isDescriptionBelowBigOverlay = props.isDescriptionBelowBigOverlay || false
  const durationTextStyle = isDescriptionBelowBigOverlay ? styles.DurationBigStyle : styles.DurationStyle
  const durationBackgroundStyle = props.durationBackgroundColor
    ? {
        backgroundColor: props.durationBackgroundColor
      }
    : {}
  return props?.duration ? (
    <CustomView style={[styles.DurationContainer, durationBackgroundStyle]}>
      <CustomText style={durationTextStyle}>{props.duration}</CustomText>
    </CustomView>
  ) : props?.showLive ? (
    <CustomView style={styles.LiveContainer}>
      <CustomText style={styles.LiveStyle}>{translate('pokerTv.live')}</CustomText>
    </CustomView>
  ) : props?.numberOfVideos ? (
    <View style={styles.SeriesNumberContainer}>
      <CustomImage source={images.series_icon} style={styles.SeriesIcon} />
      <CustomText style={styles.SeriesNumberStyle}>{props.numberOfVideos}</CustomText>
    </View>
  ) : (
    <></>
  )
})

const PlayIconCenter = memo((props: PlayIconCenterProps) => {

  const playIconAbsoluteStyle = props.isPlayIconSmall ? styles.PlayImageAbsoluteSmall : styles.PlayImageAbsoluteMedium
  return props?.show ? (
    <CustomView style={ styles.PlayIconTouchableContainer } >
      <Image source={images.play_icon} resizeMode="cover" style={ props.isAbsolute ? playIconAbsoluteStyle : styles.PlayImage} />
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

const Overlay = (props: OverlayProps & OverlayHiddenProps) => {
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
    titleStyle = {},
    showDescriptionOnBelowOverlay = false,
    isDescriptionBelowBigOverlay = false

  } = props

  return (
    <CustomTouchableOpacity activeOpacity={overlayPressOpacity} style={styles.AbsoluteFillObject} onPress={onOverlayPress && onOverlayPress}>
      <View style={styles.OverlayWrapper}>
        <CustomImage source={thumbnail} resizeMode="cover" style={styles.ThumbnailImage} />
        {
          !showDescriptionOnBelowOverlay
            ? <>
                <PlayIconCenter show={showPlayIcon} isAbsolute={false}/>
                <CustomLinearGradient angle={180} useAngle={true} colors={GRADIENT_COLORS} style={styles.GradientBackground}/>
                <View style={styles.OverlayDescriptionContainer}>
                  <CustomText numberOfLines={2} ellipsizeMode="tail" style={[styles.TitleStyle, titleStyle]}>
                    {title}
                  </CustomText>
                  <DescriptionRightComponent duration={duration} numberOfVideos={numberOfVideos} showLive={showLiveIcon} durationBackgroundColor={colors.palette.black00} />
                </View>
              </>
            : <>
                <PlayIconCenter show={showPlayIcon} isAbsolute={true} isPlayIconSmall={ props.isPlayIconSmall} />
              </>
        }
        <LoadingIcon show={showLoadingIndicator}/>
        <Progress showProgress={showProgress} progressValue={progress} />
      </View>
      {
      showDescriptionOnBelowOverlay
        ? <View style={isDescriptionBelowBigOverlay ? styles.DescriptionBelowBigContainer : styles.DescriptionBelowContainer}>
            <CustomText numberOfLines={2} ellipsizeMode="tail" style={[styles.TitleStyle, titleStyle]}>
              {title}
            </CustomText>
            <DescriptionRightComponent duration={duration} numberOfVideos={numberOfVideos} showLive={showLiveIcon} durationBackgroundColor={colors.palette.gray26} isDescriptionBelowBigOverlay={isDescriptionBelowBigOverlay} />
          </View>
        : <></>
      }
      {/* <ShareVideo showShare={showShare} onShare={onShare} /> */}
    </CustomTouchableOpacity>
  )
}

export const VideoComponent = (props: VideoComponentProps) => {
  const { PlayerComponent = <></>, type, showOverlay = true, plotlineTestId = '' } = props
  const ContainerStyle = (type: VideoComponentType) => {
    switch (type) {
      case 'carousel':
        props.overlay.showDescriptionOnBelowOverlay = false
        props.overlay.isDescriptionBelowBigOverlay = false
        props.overlay.titleStyle = styles.BoldTitleStyle
        return styles.CarouselContainer
      case 'sub-series':
        props.overlay.showDescriptionOnBelowOverlay = true
        props.overlay.isDescriptionBelowBigOverlay = false
        props.overlay.isPlayIconSmall = true
        return styles.SubSeriesContainer
      case 'shorts-list':
        return styles.ShortsContainer
      case 'shorts-playing':
        return styles.ShortsPlayingContainer
      case 'videos-horizontal-list':
        props.overlay.showDescriptionOnBelowOverlay = true
        props.overlay.isDescriptionBelowBigOverlay = false
        props.overlay.isPlayIconSmall = true
        return styles.VideoContainer
      case 'videos-vertical-list' :
        props.overlay.showDescriptionOnBelowOverlay = true
        props.overlay.isDescriptionBelowBigOverlay = true
        props.overlay.isPlayIconSmall = false
        props.overlay.titleStyle = styles.BoldTitleStyle
        return styles.VideoVerticalContainer
      case 'videos-playing':
        props.overlay.showDescriptionOnBelowOverlay = false
        props.overlay.isDescriptionBelowBigOverlay = false
        return styles.VideoPlayingContainer
      default:
        return styles.CarouselContainer
    }
  }
  const testIDProp = plotlineTestId ? { testID: plotlineTestId } : {}

  return (
    <View style={ContainerStyle(type)} {...testIDProp} >
      {PlayerComponent}
      {showOverlay ? <Overlay {...props.overlay} /> : <></>}
    </View>
  )
}

export const ViewAllCard = ({ type = 'videos-horizontal-list', onViewAllPress } : { type: ViewAllCardType, onViewAllPress: FunctionType }) => {
  const ContainerStyle = (type: ViewAllCardType) => {
    switch (type) {
      case 'sub-series':
        return styles.ViewAllSubSeriesContainer
      case 'videos-horizontal-list':
        return styles.ViewAllVideoContainer
      case 'shorts-horizontal-list':
        return styles.ViewAllShortsContainer
      default:
        return styles.ViewAllVideoContainer
    }
  }

  return (
    <CustomView style={ContainerStyle(type)}>
      <CustomTouchableOpacity style={[styles.AbsoluteFillObject, styles.ContentCenter]} onPress={onViewAllPress}>
          <CustomImage source={images["view_all_icon"]} height={48} width={48}/>
          <CustomText style={styles.ViewAll}>{translate(`pokerTv.viewAll`)}</CustomText>
      </CustomTouchableOpacity>
    </CustomView>
  )
}
