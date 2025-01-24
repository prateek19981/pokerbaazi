import { CustomView } from '@components'
import { useFocusEffect } from '@react-navigation/native'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, BackHandler, View } from 'react-native'
import RNVideo from 'react-native-video'
import { makeStyles } from './video-banner.styles'

interface IVideoBanner {
  videoUrl: string
  onModalHide: FunctionType
}
export const VideoBanner: React.FC<IVideoBanner> = observer((props) => {
  const { videoUrl, onModalHide } = props
  const [, setShowVideo] = useState(false)
  const [videoLoading, setVideoLoading] = useState(false)
  const [isFullScreen, setIsFullScreen] = useState(false)

  const styles = makeStyles(colors)

  const videoRef = useRef(null)

  const handleLoadStart = useRef(() => {
    setVideoLoading(true)
  }).current

  const handleLoadComplete = useRef(() => {
    setVideoLoading(false)
  }).current

  const resetVideo = useRef((): void => {
    setShowVideo(false)
    setVideoLoading(false)
  }).current

  useEffect(() => {
    resetVideo()
  }, [videoUrl])

  const handleOnEnterFullScreen = useRef(() => {
    setIsFullScreen(true)
  }).current

  const handleOnExitFullScreen = useRef(() => {
    setIsFullScreen(false)
  }).current

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = (): boolean => {
        if (onModalHide) {
          onModalHide()
          return true
        }
        return false
      }
      BackHandler.addEventListener('hardwareBackPress', onBackPress)
      return (): void => BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [onModalHide])
  )

  return (
    <CustomView style={[styles.VideoContainer, isFullScreen && styles.VideoContainerFull]}>
      {videoLoading && (
        <View style={[styles.VideoImage, styles.VideoLoader]}>
          <ActivityIndicator size="large" />
        </View>
      )}
      <RNVideo
        ref={videoRef}
        style={[styles.VideoImage, styles.Video]}
        source={{ uri: videoUrl }}
        playInBackground={false}
        useTextureView={false}
        disableFocus={true}
        controls
        resizeMode={'contain'}
        onLoadStart={handleLoadStart}
        onFullscreenPlayerDidPresent={handleOnEnterFullScreen}
        onFullscreenPlayerDidDismiss={handleOnExitFullScreen}
        onLoad={handleLoadComplete}
        muted={false}
      />
    </CustomView>
  )
})
