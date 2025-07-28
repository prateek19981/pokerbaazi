import React, { useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import {
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomText,
  CustomVideo,
  ModalAnimation,
  ModalType,
  SwipeModal
} from '@components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

import { styles } from './bad-beat-common-modal.styles'

export const BadBeatCommonModal: React.FC = observer(() => {
  const store = useStores()
  const [showVideo, setShowVideo] = useState(false)
  const videoRef = useRef(null)
  const { badBeatCommonModalVisibility, setBadBeatCommonModalVisibility } = store.BadBeatCounterStore
  const [videoLoading, setVideoLoading] = useState(false)

  const { thumbnail, title, descriptions, videoUrl } = badBeatCommonModalVisibility?.data || {}

  const closeBannerModal = useRef(() => {
    store.AudioPlayerStore.setPlaying()
    trackEventCleverTap(TRACK_EVENTS.BAD_BEAT_POPUP_CLICKED, store.AuthStore, {}, true, true)
    setBadBeatCommonModalVisibility(false, {})
    setShowVideo(false)
    videoRef?.current?.stopAsync()
  }).current

  const onPressVideoPlay = useRef(() => {
    store.AudioPlayerStore.setPlaying(false)
    setShowVideo(!showVideo)
  }).current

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

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.Modal}
      inOutAnimation={ModalAnimation.FADE}
      isVisible={badBeatCommonModalVisibility?.visible}
      tag={'BadBeatCommonModal'}
      modalType={ModalType.NON_ANIMATED}
    >
      <View style={styles.Container}>
        <CustomText style={styles.Heading}>{title}</CustomText>
        <View style={styles.VideoContainer}>
          {!showVideo
            ? (
              <CustomImageBackground style={styles.VideoImage} contentFit={'cover'} source={images[thumbnail]}>
                <CustomPressable style={styles.ButtonContainer} useRn={true} onPress={onPressVideoPlay}>
                  <CustomImage style={styles.PlayButton} contentFit={'contain'} source={images.image_video_play_button} />
                </CustomPressable>
                <View style={styles.Overlay} />
              </CustomImageBackground>
            )
            : (
              <>
                {
                  videoLoading && (
                    <View style={[styles.VideoImage, styles.VideoLoader]}>
                      <ActivityIndicator size="large" />
                    </View>
                  )
                }
                <CustomVideo
                  ref={videoRef}
                  style={[styles.VideoImage, styles.Video]}
                  source={{ uri: videoUrl }}
                  isLooping={false}
                  useNativeControls={true}
                  playInBackground={true}
                  useTextureView={false}
                  disableFocus={true}
                  onPlaybackStatusUpdate={handleVideoProgress}
                  onLoadStart={handleLoadStart}
                  onLoad={handleLoadComplete}
                  muted={false}
                />
              </>
            )}
        </View>
        <View>
          {descriptions?.map((guideline, index) => (
            <View key={index} style={styles.GuidelineContainer}>
              <CustomText style={styles.Guideline}>{guideline}</CustomText>
            </View>
          ))}
        </View>
        <CustomPressable style={styles.OkayButton} useRn={false} animated={false} onPress={closeBannerModal}>
          <CustomText style={styles.OkayText}>Understood</CustomText>
        </CustomPressable>
      </View>
    </SwipeModal>
  )
})
