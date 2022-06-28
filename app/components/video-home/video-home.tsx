import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useTheme } from '@theme'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { VideoHomeProps } from './video-home.props'
import { makeStyles } from './video-home.style'
import { Logger } from '@baazi-games/rn-services-logger/index'
import Video from 'react-native-video'
import FullScreenIcon from './assets/full-screen-icon.svg'
import CloseIcon from './assets/close-icon.svg'
import { useStores } from '@models'
import { Device } from '@baazi-games/rn-utils-device'

export const VideoHome: FunctionComponent<VideoHomeProps> = observer((props) => {

  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const homeVideoConfig = store.AppStaticConfigStore.homeVideoConfig
  const videoAspectRatio = homeVideoConfig.videoAspectRatio
  const videoWidth = 200
  const videoHeight = Math.round(videoWidth / videoAspectRatio)

  const videoRef = useRef(null)
  const [isBuffering, setIsBuffering] = useState(false)
  const [isMaximised, setIsMaximised] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    Logger.info('homeVideoConfig', { homeVideoConfig, count: store.AppStateStore.videoPlayedCount })
    if (homeVideoConfig?.videoEnabled && homeVideoConfig?.videoUrl) {
      if (homeVideoConfig?.videoUrl === store.AppStateStore.lastPlayedVideoUrl) {
        if (store.AppStateStore.videoPlayedCount < homeVideoConfig.videoPlayCount) {
          store.AppStateStore.setShowVideoPlayer(true, homeVideoConfig?.videoUrl)
          store.AppStateStore.updateVideoPlayedCount()
        }
      } else {
        store.AppStateStore.updateVideoPlayedCount(true)
        store.AppStateStore.setShowVideoPlayer(true, homeVideoConfig?.videoUrl)
      }
    }
  }, [homeVideoConfig])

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
    setIsPlaying(false)
  }, [])

  const onVideoProgress = useCallback((progress) => {
    Logger.info('progress', progress)
  }, [])

  const onClose = () => {
    setAudioEnabled(false)
    setIsPlaying(false)
    store.AppStateStore.setShowVideoPlayer(false, "")
  }

  const onFullScreen = () => {
    if (Device.isAndroid) {
      if (!isMaximised) {
        setAudioEnabled(true)
        videoRef?.current.seek(0)
      } else {
        setAudioEnabled(false)
      }
      setIsMaximised(!isMaximised)
    } else {
      setAudioEnabled(true)
      videoRef?.current.presentFullscreenPlayer()
      videoRef?.current.seek(0)
    }
  }

  if (!store.AppStateStore.showVideoPlayer || !store.AppStateStore.lastPlayedVideoUrl) {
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
        // onProgress={onVideoProgress}
        style={styles.VideoStyle}
        paused={!isPlaying}
        muted={!audioEnabled}
        repeat={true}
        resizeMode={'contain'}
      />
      <View style={[styles.ButtonsContainer, isMaximised && styles.ButtonsContainerFullScreen]}>
        <CustomTouchableOpacity style={styles.PlayStyle} onPress={onClose}>
          <CloseIcon fill={colors.palette.white} width={18} height={18} />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.SoundStyle} onPress={onFullScreen}>
          <FullScreenIcon color={colors.palette.white} fill={colors.palette.white} width={24} height={24} />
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
