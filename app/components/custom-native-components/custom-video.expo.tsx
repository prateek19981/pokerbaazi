import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Video } from 'expo-av'
import RNVideo from 'react-native-video'

import { Device } from '@utils'

const CustomVideoAndroid = forwardRef((props:any, ref) => {

  const { style, ...rest } = props
  const videoRef = useRef(null)

  useImperativeHandle(ref, () => ({
    playAsync: () => {},

    stopAsync: () => {},

    setIsMutedAsync: () => {},

    presentFullscreenPlayer: () => {
      videoRef.current.presentFullscreenPlayer()
    },

  }))

  return (
    <RNVideo
      ref={videoRef}
      style={style}
      controls={true}
      {...rest}/>
  )

})

// Using 'react-native-video' for Android because of the crash - https://github.com/expo/expo/issues/20852
export const CustomVideo = Device.isIOS ? Video : CustomVideoAndroid
