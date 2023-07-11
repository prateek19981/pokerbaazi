import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Video } from 'expo-av'
import RNVideo from 'react-native-video'

import { Device } from '@utils'

const CustomVideoAndroid = forwardRef((props:any, ref) => {

  const { shouldPlay, isLooping, isMuted, useNativeControls, style, ...rest } = props
  const videoRef = useRef(null)

  const onVideoPlaybackStateChanged = ({ nativeEvent }) => {
    nativeEvent.isPlaying && videoRef.current?.setNativeProps({ muted: false })
    props.onVideoPlaybackStateChanged?.()
  }

  useImperativeHandle(ref, () => ({
    playAsync: () => {
      videoRef.current?.setNativeProps({ paused: false })
    },

    stopAsync: () => {
      videoRef.current?.setNativeProps({ paused: true })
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

  return (
    <RNVideo
      ref={videoRef}
      style={style}
      controls={useNativeControls}
      paused={!shouldPlay}
      muted={!shouldPlay || isMuted}
      repeat={isLooping}
      onVideoPlaybackStateChanged={onVideoPlaybackStateChanged}
      {...rest}/>
  )

})

// Using 'react-native-video' for Android because of the crash - https://github.com/expo/expo/issues/20852
export const CustomVideo = Device.isIOS ? Video : CustomVideoAndroid
export * from 'expo-av'
