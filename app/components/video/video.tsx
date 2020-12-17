import React, { FunctionComponent, memo } from 'react'
import RNVideo from 'react-native-video'
import { Device } from '@utils'
import { Video as VideoAv } from 'expo-av'

export const Video: FunctionComponent<any> = memo(({ playerRef, ...props }) => {
  const Video = Device.isExpo ? VideoAv : RNVideo
  // Fixes props typings warning, since expo-av doesn't have these props.
  if (Device.isExpo) {
    delete props['onEnd']
    delete props['paused']
  }
  return (<Video ref={playerRef} {...props}/>)
})
