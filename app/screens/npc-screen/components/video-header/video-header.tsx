import React, { useRef, useState } from 'react'

import { CustomView, CustomVideo, CustomImage } from '@components'
import { styles } from './video-header.styles'
import { ResizeMode } from 'react-native-video'
interface VideoHeaderProps {
  videoUri: string
  imageUri: string
}
export const VideoHeader = (props: VideoHeaderProps) => {
  const videoRef = useRef(null)
  const { videoUri, imageUri } = props
  const [showImage, setShowImage] = useState(true)

  const handleLoadComplete = useRef(() => {
    setShowImage(false)
    videoRef?.current?.playAsync()
  }).current

  return (
    <CustomView style={styles.VideoContainer}>
      {showImage && <CustomImage style={styles.VideoImage} contentFit={'cover'} source={{ uri: imageUri || '' }} />}
      <CustomVideo
        ref={videoRef}
        style={[styles.VideoImage, styles.Video]}
        source={{ uri: videoUri }}
        isLooping={true}
        useNativeControls={false}
        playInBackground={false}
        useTextureView={false}
        disableFocus={false}
        onLoad={handleLoadComplete}
        resizeMode={ResizeMode.COVER}
        sendVideoProgressEvent={false}
      />
    </CustomView>
  )
}
