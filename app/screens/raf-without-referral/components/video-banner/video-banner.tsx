import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomView, CustomVideo, CustomImageBackground, CustomPressable, CustomImage } from '@components'
import { Device, images } from '@utils'
import { useStores } from '@models'
import { styles } from './video-banner.styles'
import { FOCUSED_TAB_LABEL } from '@constants'

export const VideoBanner = observer(() => {
  const store = useStores()
  const [showVideo, setShowVideo] = useState(false)
  const [videoLoading, setVideoLoading] = useState(false)
  const { bannerVideoUriEnglish, bannerVideoUriHindi, videoThumbnailEnglish, videoThumbnailHindi } =
    store.AppStaticConfigStore?.rafConfig || {}
  const {rafFocusedTab} = store.ReferralStore

  const videoRef = useRef(null)
  const videoUrl = store.AppStateStore?.isAppLanguageEnglish ? bannerVideoUriEnglish : bannerVideoUriHindi
  const videoThumbnail = store.AppStateStore?.isAppLanguageEnglish ? videoThumbnailEnglish : videoThumbnailHindi
  const handleVideoProgress = useRef((e) => {
    if (Device.isAndroid && e.currentTime > e.playableDuration) {
      setShowVideo(false)
    }
  }).current

  const handleLoadStart = useRef(() => {
    setVideoLoading(true)
  }).current

  const handleLoadComplete = useRef(() => {
    setVideoLoading(false)
    videoRef?.current?.playAsync()
  }).current

  const resetVideo = useRef(async () => {
    setShowVideo(false)
    setVideoLoading(false)
    await videoRef.current?.stopAsync()
  }).current

  const onPressVideoPlay = useRef(() => {
    setShowVideo(!showVideo)
  }).current

  useEffect(() => {
    resetVideo()
  }, [videoUrl])

  useEffect(()=>{
    if (rafFocusedTab !== FOCUSED_TAB_LABEL.RAF_WITHOUT_REFERRAL )  {
      videoRef.current?.stopAsync()
    } 
  },[rafFocusedTab])

  return (
    <CustomView style={styles.VideoContainer}>
      {!showVideo ? (
        <CustomImageBackground style={styles.VideoImage} contentFit={'cover'} source={{uri: videoThumbnail || ''}}>
          <CustomPressable style={styles.ButtonContainer} useRn={true} onPress={onPressVideoPlay}>
            <CustomImage style={styles.PlayButton} contentFit={'contain'} source={images['image_video_play_button']} />
          </CustomPressable>
          <View style={styles.Overlay}></View>
        </CustomImageBackground>
      ) : (
        <>
          {videoLoading && (
            <View style={[styles.VideoImage, styles.VideoLoader]}>
              <ActivityIndicator size="large" />
            </View>
          )}
          <CustomVideo
            ref={videoRef}
            style={[styles.VideoImage, styles.Video]}
            source={{ uri: videoUrl }}
            isLooping={false}
            useNativeControls={true}
            playInBackground={false}
            useTextureView={false}
            disableFocus={true}
            onPlaybackStatusUpdate={handleVideoProgress}
            onLoadStart={handleLoadStart}
            onLoad={handleLoadComplete}
            muted={false}
          />
        </>
      )}
    </CustomView>
  )
})
