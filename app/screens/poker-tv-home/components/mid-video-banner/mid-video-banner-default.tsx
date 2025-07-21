import React, { useRef, useState } from 'react'
import { StyleSheet } from 'react-native'
import { CustomView, CustomImage, CustomTouchableOpacity, Icon, CustomFastText, CustomLinearGradient } from '@components'
import { Video as ExpoVideo, ResizeMode, VideoFullscreenUpdate, VideoFullscreenUpdateEvent } from 'expo-av'
import { SVGS } from '@assets'
import { palette } from '@theme'
import { Logger } from '@services'
import { styles } from './mid-video-banner.styles'
import { StackActions, useIsFocused, useNavigation } from '@react-navigation/native'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { VideoBannerInterface } from './mid-video-banner-props'
import { Portal } from '@gorhom/portal'
import Animated, { FadeOut } from 'react-native-reanimated'

export const MidBannerDefault: React.FC<VideoBannerInterface> = (props) => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMute, setIsMute] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isFullscreenOverlayVisible, setIsFullscreenOverlayVisible] = useState(false)

  const videoRef = useRef<ExpoVideo>(null)
  const shouldPlay = isFocused && isPlaying && props?.isMidVideoBannerVisible

  const playbackStatusRef = useRef<boolean>(false)
  const [playbackStatus, setPlaybackStatus] = useState<boolean>(false)

  const handleZoom = (): void => {
    if (videoRef.current) {
      videoRef.current.presentFullscreenPlayer()
    }
  }

  const onPlaybackStatusUpdate = (e): void => {
    playbackStatusRef.current = !!e?.isPlaying
  }

  const handleFullscreenUpdate = (event: VideoFullscreenUpdateEvent): void => {
    switch (event.fullscreenUpdate) {
      case VideoFullscreenUpdate.PLAYER_WILL_PRESENT:
        Device.isAndroid && setIsFullscreenOverlayVisible(true)
        break
      case VideoFullscreenUpdate.PLAYER_WILL_DISMISS:
        Device.isAndroid && setIsFullscreenOverlayVisible(false)
        setPlaybackStatus(!!playbackStatusRef.current)
        break
      case VideoFullscreenUpdate.PLAYER_DID_DISMISS:
        Device.isAndroid && setIsFullscreenOverlayVisible(false)
        if (videoRef.current && shouldPlay) {
          if (playbackStatus) {
            videoRef.current?.playAsync()
            setIsPlaying(true)
          } else {
            videoRef.current?.pauseAsync()
            setIsPlaying(false)
          }
        }
        break
      default:
        break
    }
  }

  const onLoad = (): void => {
    setIsLoaded(true)
  }

  const handlePlay = (): void => {
    if (isLoaded) {
      setIsPlaying(!isPlaying)
    }
  }

  const handleMute = (): void => {
    setIsMute(!isMute)
  }

  const PosterComponent = React.useCallback(
    () => <CustomImage source={{ uri: props.video?.thumbnailUri }} style={StyleSheet.absoluteFillObject} />,
    [props.video.thumbnailUri]
  )

  const onViewMore = (): void => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: props?.source,
      section: 'Mid Video Banner',
      section_title: props.title
    })
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      source: props?.source,
      section: 'Mid Video Banner',
      section_title: props.title
    })
    props.params?.screenName && navigation.dispatch(StackActions.push(props.params?.screenName, { ...props.params.extraParams }))
  }

  Logger.log(`[pokerTv] [videoBanner] playingState ${JSON.stringify({ isMute, isPlaying })}`)
  if (!props.video) {return null}
  return (
    <CustomView testID={props.testID} style={styles.SectionContainer}>
      <CustomImage source={{ uri: props.backgroundImage }} style={StyleSheet.absoluteFillObject} />
      <CustomView style={styles.TitleContainer}>
        <CustomFastText style={styles.SectionTitle}>{props.title || ''}</CustomFastText>
        <CustomFastText style={styles.SectionDesc}>{props.description || ''}</CustomFastText>
      </CustomView>
      <CustomView style={styles.PlayerContainer}>
        <ExpoVideo
          ref={videoRef}
          source={{ uri: props.video?.videoUri }}
          style={styles.Player}
          useNativeControls={false}
          resizeMode={ResizeMode.CONTAIN}
          isLooping
          shouldPlay={shouldPlay}
          isMuted={isMute}
          onLoad={onLoad}
          usePoster
          PosterComponent={PosterComponent}
          onFullscreenUpdate={handleFullscreenUpdate}
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
        />
        <CustomLinearGradient
          colors={[palette.blackTransparent, palette.black00]}
          style={styles.Gradient}
        />
        <CustomView style={styles.VideoOverlayContainer} >
          <CustomTouchableOpacity onPress={handlePlay} style={styles.PlayButtonContainer}>
            {isPlaying ? <SVGS.TvPause width={32} height={32} /> : <SVGS.TvPlay width={32} height={32} />}
          </CustomTouchableOpacity>
          <CustomView style={styles.OverlayTitleContainer}>
            <CustomFastText style={styles.OverlayTitle} numberOfLines={1}>{props?.video?.title || ''}</CustomFastText>
          </CustomView>
          <CustomTouchableOpacity onPress={handleMute} style={styles.MuteButtonContainer}>
            {isMute ? <SVGS.Mute width={24} height={24} /> : <SVGS.UnMute width={24} height={24} />}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={handleZoom} style={styles.ZoomButtonContainer}>
            { <SVGS.ExpandIcon width={22} height={22} />}
          </CustomTouchableOpacity>
        </CustomView>
        {Device.isAndroid && isFullscreenOverlayVisible && (
          <Portal name='fullscreen-background-overlay'>
            <CustomView style={styles.FullScreenBackgroundOverlay} pointerEvents="none">
              <Animated.View style={styles.BlackBackgroundScreen} exiting={FadeOut.duration(150)} />
            </CustomView>
          </Portal>
        )}
      </CustomView>
      <CustomTouchableOpacity style={styles.ViewMoreContainer} onPress={onViewMore}>
        <CustomFastText style={styles.ViewMoreText} numberOfLines={1}>{translate('pokerTv.viewMore')}</CustomFastText>
        <Icon name='ios-arrow-forward' size={16} color={palette.white}/>
      </CustomTouchableOpacity>
    </CustomView>
  )
}
