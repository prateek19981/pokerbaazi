import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useTheme } from '@theme'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { VideoHomeProps } from './video-home.props'
import { makeStyles } from './video-home.style'
import { Logger } from '@baazi-games/rn-services-logger/index'
import Video from 'react-native-video'
import { useStores } from '@models'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomImage } from '../custom-image'
import { images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'

export const VideoHome: FunctionComponent<VideoHomeProps> = observer(() => {

  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const { videoUrl, videoEnabled, videoAspectRatio, videoPlayCount } = store.AppStaticConfigStore.homeVideoConfig
  const videoWidth = 200
  const videoHeight = Math.round(videoWidth / videoAspectRatio)

  const videoRef = useRef(null)
  const [isBuffering, setIsBuffering] = useState(false)
  const [isMaximised, setIsMaximised] = useState(false)

  useEffect(() => {
    if (videoEnabled && videoUrl) {
      if (videoUrl === store.AppStateStore.lastPlayedVideoUrl) {
        if (store.AppStateStore.videoPlayedCount < videoPlayCount) {
          store.AppStateStore.setShowVideoPlayer(true, videoUrl)
          store.AppStateStore.updateVideoPlayedCount()
        }
      } else {
        store.AppStateStore.updateVideoPlayedCount(true)
        store.AppStateStore.setShowVideoPlayer(true, videoUrl)
      }
    }
  }, [videoUrl])

  const onBuffer = useCallback((state) => {
    Logger.info('state', state)
    if (state?.isBuffering === true) {
      setIsBuffering(true)
    } else if (state?.isBuffering === false) {
      setIsBuffering(false)
    }
  }, [])

  const onError = useCallback((error) => {
    Logger.info('error', error)
    videoRef?.current.setNativeProps({ paused: true })
  }, [])

  const onFullscreenPlayerDidPresent = useCallback((state) => {
    Logger.info('onFullscreenPlayerDidPresent', state)
    trackEventCleverTap(
      TRACK_EVENTS.HOME_VIDEO_MAXIMIZE_CLICKED,
      store.AuthStore,
      { video_url: store.AppStateStore.lastPlayedVideoUrl }
    )
    videoRef?.current.seek(0)
    videoRef?.current.setNativeProps({ muted: false })
    videoRef?.current.setNativeProps({ paused: false })
  }, [])

  const onFullscreenPlayerDidDismiss = useCallback((state) => {
    trackCustomEventFirebase(
      TRACK_EVENTS.HOME_VIDEO_MINIMIZE_CLICKED,
      store.AuthStore,
      { video_url: store.AppStateStore.lastPlayedVideoUrl }
    )
    Logger.info('onFullscreenPlayerDidDismiss', state)
    videoRef?.current.setNativeProps({ paused: false })
    videoRef?.current.setNativeProps({ muted: false })
  }, [])

  const onClose = () => {
    trackCustomEventFirebase(
      TRACK_EVENTS.HOME_VIDEO_CLOSE_CLICKED,
      store.AuthStore,
      { video_url: store.AppStateStore.lastPlayedVideoUrl }
    )
    videoRef?.current.setNativeProps({ muted: true })
    videoRef?.current.setNativeProps({ paused: true })
    store.AppStateStore.setShowVideoPlayer(false, "")
  }

  const onFullScreen = () => {
    if (Device.isAndroid) {
      if (!isMaximised) {
        trackEventCleverTap(
          TRACK_EVENTS.HOME_VIDEO_MAXIMIZE_CLICKED,
          store.AuthStore,
          { video_url: store.AppStateStore.lastPlayedVideoUrl }
        )
        videoRef?.current.setNativeProps({ muted: false })
        videoRef?.current.seek(0)
        videoRef?.current.setNativeProps({ controls: true })
      } else {
        trackCustomEventFirebase(
          TRACK_EVENTS.HOME_VIDEO_MINIMIZE_CLICKED,
          store.AuthStore,
          { video_url: store.AppStateStore.lastPlayedVideoUrl }
        )
        videoRef?.current.setNativeProps({ controls: false })
      }
      setIsMaximised(!isMaximised)
    } else {
      videoRef?.current.presentFullscreenPlayer()
    }
  }

  if (!store.AppStateStore.showVideoPlayer || !store.AppStateStore.lastPlayedVideoUrl || Device.isDebug) {
    return null
  }

  return (
    <View style={[
      isMaximised ? styles.VideoContainerFull : styles.VideoContainer,
      { width: isMaximised ? Device.screenWidth : videoWidth, height: isMaximised ? Device.screenHeight : videoHeight }
    ]}>
      <Video
        source={{ uri: store.AppStateStore.lastPlayedVideoUrl }}
        ref={videoRef}
        onBuffer={onBuffer}
        onVideoBuffer={onBuffer}
        onError={onError}
        style={styles.VideoStyle}
        paused={false}
        muted={true}
        repeat={true}
        resizeMode={'contain'}
        ignoreSilentSwitch={"ignore"}
        onFullscreenPlayerDidPresent={onFullscreenPlayerDidPresent}
        onFullscreenPlayerDidDismiss={onFullscreenPlayerDidDismiss}
        controls={Device.isAndroid}
      />
      <View style={[styles.ButtonsContainer, isMaximised && styles.ButtonsContainerFullScreen]}>
        <CustomTouchableOpacity hitSlop={styles.ButtonHitSlop} onPress={onClose}>
          <CustomImage style={styles.CloseStyle} source={images['close_icon']} />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity hitSlop={styles.ButtonHitSlop} onPress={onFullScreen}>
          <CustomImage style={styles.ExpandStyle} source={images['full_screen_icon']} />
        </CustomTouchableOpacity>
      </View>
      {isBuffering
        ? <View style={styles.LoaderContainer}>
            <ActivityIndicator size={'large'} color={colors.palette.white}/>
          </View>
        : null
      }
    </View>
  )
})
