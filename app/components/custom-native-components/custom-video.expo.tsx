import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Video as ExpoVideo } from 'expo-av'
import RNVideo from 'react-native-video'

import { Device, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'

const TRACK_EVENT_PROGRESS = [100, 75, 50, 25, 0]

const CustomVideoAndroid = forwardRef((props: any, ref) => {
  const {
    name,
    source,
    shouldPlay,
    isLooping,
    isMuted,
    useNativeControls,
    style,
    onPlaybackStatusUpdate,
    onLoad,
    sendVideoProgressEvent = true,
    ...rest
  } = props
  const videoRef = useRef<RNVideo>(null)
  const lastVideoProgress = useRef(-1)
  const store = useStores()

  const onVideoPlaybackStateChanged = ({ nativeEvent }) => {
    nativeEvent.isPlaying && videoRef.current?.setNativeProps({ muted: false })
    props.onVideoPlaybackStateChanged?.()
  }

  useImperativeHandle(ref, () => ({
    playAsync: () => {
      videoRef.current?.resume()
    },

    stopAsync: () => {
      videoRef.current?.pause()
    },

    setIsMutedAsync: (muted = true) => {
      videoRef.current?.setNativeProps({ muted })
    },

    presentFullscreenPlayer: () => {
      videoRef.current?.presentFullscreenPlayer()
    },
    // TO BE ADDED
    // seekTo: (seconds: number) => {
    //   videoRef.current?.seek(seconds)
    // }
  }))

  const exitFullScreen = () => {
    videoRef.current?.dismissFullscreenPlayer()
  }

  const onProgress = (event: any) => {
    if (sendVideoProgressEvent) {
      const currentTime = event.currentTime
      const duration = event.seekableDuration

      const videoProgress = (currentTime * 100) / (duration ?? 1) + 2 // margin of 2 is added for rounding off at 100% position
      const trackProgress = TRACK_EVENT_PROGRESS.find((e) => e <= videoProgress)

      if (trackProgress !== undefined && lastVideoProgress.current !== trackProgress) {
        lastVideoProgress.current = trackProgress
        trackEventCleverTap(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
          VIDEO_COMPLETED: `${trackProgress}%`,
          VIDEO_NAME: name,
          VIDEO_URL: source?.uri,
        })
      }
      onPlaybackStatusUpdate?.(event)
    }
  }

  return (
    <RNVideo
      ref={videoRef}
      source={source}
      style={style}
      controls={useNativeControls}
      paused={!shouldPlay}
      muted={!shouldPlay || isMuted}
      repeat={isLooping}
      onProgress={onProgress}
      onVideoPlaybackStateChanged={onVideoPlaybackStateChanged}
      onLoad={onLoad}
      onFullscreenPlayerWillDismiss={() => { exitFullScreen() }}
      {...rest}
    />
  )
})

const CustomVideoIOS = forwardRef((props: any, ref) => {
  const { name, onPlaybackStatusUpdate, source, sendVideoProgressEvent = true, ...restProps } = props
  const lastVideoProgress = useRef(-1)
  const store = useStores()

  const onProgress = (event: any) => {
    if (sendVideoProgressEvent) {
      const currentTime = event.positionMillis
      const duration = event.durationMillis

      const videoProgress = (currentTime * 100) / (duration ?? 1) + 2 // margin of 2 is added for rounding off at 100% position
      const trackProgress = TRACK_EVENT_PROGRESS.find((e) => e <= videoProgress)
      if (trackProgress !== undefined && lastVideoProgress.current !== trackProgress) {
        lastVideoProgress.current = trackProgress
        trackEventCleverTap(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
          VIDEO_COMPLETED: `${trackProgress}%`,
          VIDEO_NAME: name,
          VIDEO_URL: source?.uri,
        })
      }

      onPlaybackStatusUpdate?.(event)
    }
  }

  return <ExpoVideo ref={ref} source={source} onPlaybackStatusUpdate={onProgress} {...restProps} />
})

// Using 'react-native-video' for Android because of the crash - https://github.com/expo/expo/issues/20852
export const CustomVideo = Device.isIOS ? CustomVideoIOS : CustomVideoAndroid
export * from 'expo-av'
