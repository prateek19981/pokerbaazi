import React, { FunctionComponent, memo } from 'react'
import RNVideo from 'react-native-video'
import { Device } from '@utils'
import { Video as VideoAv } from 'expo-av'

export const Video: FunctionComponent<any> = memo(({ playerRef, ...props }) => {
  const Video = Device.isBare ? RNVideo : VideoAv
  return (<Video ref={playerRef} {...props}/>)
})
