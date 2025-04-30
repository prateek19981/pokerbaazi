import React, { useEffect, useRef, useState } from 'react'
import { StyleSheet } from 'react-native'
import { CustomView, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { Video as ExpoVideo, ResizeMode, VideoFullscreenUpdate, VideoFullscreenUpdateEvent } from 'expo-av'
import { SVGS } from '@assets'
import { styles } from './poker-tv-series-group-video-banner.styles'
import { useIsFocused } from '@react-navigation/native'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { Portal } from '@gorhom/portal'
import Animated, { FadeOut } from 'react-native-reanimated'
interface VideoBannerInterface {
  logParams: ObjectType
  videoUri: string
  thumbnailUri: string
  testID: string
  shouldAutoPause?: boolean
}

export const PokerTvSeriesGroupVideoBanner: React.FC<VideoBannerInterface> = (props) => {
  const logParams = props.logParams || {}
  const videoRef = useRef<ExpoVideo>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const store = useStores()
  const [isMute, setIsMute] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const isFocused = useIsFocused()
  const isInitialEventLogged = useRef(false)
  const playbackStatusRef = useRef<boolean>(false)
  const [playbackStatus, setPlaybackStatus] = useState<boolean>(false)
  const [isFullscreenOverlayVisible, setIsFullscreenOverlayVisible] = useState(false)

  const shouldPlay = isFocused && isPlaying && !props?.shouldAutoPause

  const logEvents = (soundMode: 'enable'|'disable', playMode: 'auto'|'manual' ) => {
    trackEventCleverTap(TRACK_EVENTS.TOP_VIDEO_PLAY_ACTION, store.AuthStore, {
      sound_mode: soundMode,
      play_mode: playMode,
      ...logParams
    })
  }
  const onLoad = (): void => { setIsLoaded(true)}

  const handlePlay = (): void => {
    if (isLoaded) {
      logEvents(isMute ? 'disable' : 'enable', 'manual')
      setIsPlaying(!isPlaying)
    }
  }

  const handleMute = (): void => {
    const newVal = !isMute
    setIsMute(newVal)
    logEvents(newVal ? 'disable' : 'enable', 'manual')
  }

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

  const PosterComponent = React.useCallback(() => <CustomImage source={{ uri: props.thumbnailUri }} style={StyleSheet.absoluteFillObject} />, [props.thumbnailUri])

  useEffect(() => {
    if (!isInitialEventLogged.current) {
      logEvents(isMute ? 'disable' : 'enable', 'auto')
      isInitialEventLogged.current = true
    }
  }, [])

  return (
    <CustomView testID={props.testID} style={styles.PlayerContainer}>
      <ExpoVideo
        ref={videoRef}
        source={{ uri: props.videoUri }}
        style={styles.PlayerContainer}
        useNativeControls={false}
        resizeMode={ResizeMode.CONTAIN}
        isLooping
        shouldPlay={isFocused && isPlaying && !props?.shouldAutoPause}
        isMuted={isFocused && isMute}
        onLoad={onLoad}
        usePoster
        PosterComponent={PosterComponent}
        onFullscreenUpdate={handleFullscreenUpdate}
        onPlaybackStatusUpdate={onPlaybackStatusUpdate}
      />
      <CustomView style={StyleSheet.absoluteFillObject}>
        <CustomTouchableOpacity onPress={handlePlay} style={styles.PlayButtonContainer}>
          { isPlaying ? <SVGS.TvPause width={40} height={40} /> : <SVGS.TvPlay width={40} height={40} />}
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={handleMute} style={styles.MuteButtonContainer}>
          { isMute ? <SVGS.Mute width={22} height={22} /> : <SVGS.UnMute width={22} height={22} />}
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={handleZoom} style={styles.ZoomButtonContainer}>
          { <SVGS.ExpandIcon width={22} height={22} />}
        </CustomTouchableOpacity>
        {Device.isAndroid && isFullscreenOverlayVisible && (
          <Portal name='fullscreen-background-overlay'>
            <CustomView style={styles.FullScreenBackgroundOverlay} pointerEvents="none">
              <Animated.View style={styles.BlackBackgroundScreen} exiting={FadeOut.duration(150)} />
            </CustomView>
          </Portal>
        )}
      </CustomView>
    </CustomView>
  )
}
