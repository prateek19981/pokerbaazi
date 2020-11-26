import React, { FunctionComponent, memo } from 'react'
import RNVideo from 'react-native-video'
import { config } from '@config'
import { Video as VideoAv } from 'expo-av'

export const Video: FunctionComponent<any> = memo(({ playerRef, ...props }) => {
  const Video = config.IS_DEV ? VideoAv : RNVideo
  return (<Video ref={playerRef} {...props}/>)
})
