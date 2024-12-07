import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomVideo, Icon, ModalAnimation, SwipeModal } from '@components'
import { StoreRef, useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { translate } from '@translate'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { Easing, FadeIn } from 'react-native-reanimated'
import { styles } from './awards-trophy-video.styles'

const buttonText = 'Enter Now'

export const AwardsTrophyVideo = observer(() => {
  const store = useStores()
  const [showVideo, setShowVideo] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const videoRef = useRef(null)
  const [videoLoading, setVideoLoading] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const navigation = useNavigation()
  const userId = store.AuthStore.userId
  const { introVideoUrl } = StoreRef?.store?.AppStaticConfigStore.trophyCabinetConfig || {}
  const ReanimatedView = Reanimated.createAnimatedComponent(View)
  const enteringButton = FadeIn.duration(400).easing(Easing.out(Easing.exp))

  const fetchData = async (): Promise<void> => {
    await store.TrophyCabinetStore.fetchAwardsAvailable(userId)
  }
  useEffect(() => {
    fetchData()
  }, [userId])

  const closeBannerModal = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.TROPHY_INTRO_VIDEO_CANCEL, StoreRef.store?.AuthStore)
    videoRef?.current?.stopAsync()
    store.TrophyCabinetStore.updateVideoSeenCount()
    store.TrophyCabinetStore.setIsTrophyVideoVisible(false)
    setShowVideo(false)
  }).current

  const onPressNavigate = (screen: string, userId: number) => {
    trackEventCleverTap(TRACK_EVENTS.TROPHY_INTRO_VIDEO_ENTER_NOW, StoreRef.store?.AuthStore)
    closeBannerModal()
    screen && navigation.navigate(screen, userId)
  }

  const handleVideoProgress = useRef((status) => {
    if (Device.isAndroid && status.currentTime > status.playableDuration) {
      setShowVideo(false)
    }
    const playableDuration = Device.isIOS ? status.playableDurationMillis : status.playableDuration
    const currentTime = Device.isIOS ? status.positionMillis : status.currentTime

    if (playableDuration && currentTime) {
      const remainingTime = (playableDuration - currentTime) / (Device.isIOS ? 1000 : 1)
      if (remainingTime <= 3 && remainingTime > 0) {
        setShowButton(true)
      } else if (remainingTime > 3) {
        setShowButton(false)
      }
    }
    if (status.didJustFinish) {
      trackEventCleverTap(TRACK_EVENTS.TROPHY_INTRO_VIDEO_END, StoreRef?.store?.AuthStore)
    }
  }).current

  const handleLoadStart = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.TROPHY_INTRO_VIDEO_VIEWED, StoreRef.store?.AuthStore)
    setVideoLoading(true)
  }).current

  const handleLoadComplete = useRef(() => {
    setVideoLoading(false)
    videoRef?.current?.playAsync()
  }).current

  const onVideoEnd = () => {
    trackEventCleverTap(TRACK_EVENTS.TROPHY_INTRO_VIDEO_END, StoreRef?.store?.AuthStore)
  }

  return (
    <SwipeModal
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.Modal}
      inOutAnimation={ModalAnimation.FADE}
      isVisible={isVisible}
    >
      <View style={styles.Container}>
        {videoLoading && <CustomImage source={getImage('trophy_intro_video_thumbnail')} style={styles.VideoThumbnail} resizeMode="cover" />}
        <CustomVideo
          ref={videoRef}
          style={[styles.VideoImage, styles.Video]}
          source={{ uri: introVideoUrl }}
          isLooping={false}
          useNativeControls={false}
          playInBackground={false}
          disableFocus={true}
          onEnd={onVideoEnd}
          onPlaybackStatusUpdate={handleVideoProgress}
          onLoadStart={handleLoadStart}
          onLoad={handleLoadComplete}
          muted={false}
        />

        <CustomTouchableOpacity style={styles.CloseButton} onPress={closeBannerModal}>
          <Icon name={'header-cross'} color={colors.palette.white} size={12} />
        </CustomTouchableOpacity>

        {showButton && (
          <ReanimatedView entering={enteringButton} style={styles.ButtonContainer}>
            <CustomTouchableOpacity style={styles.OkayButton} onPress={() => onPressNavigate('TrophyAndCabinet', userId)}>
              <CustomText style={styles.OkayText}>{translate('trophyAndCabinet.enterNowButton')}</CustomText>
            </CustomTouchableOpacity>
          </ReanimatedView>
        )}
      </View>
    </SwipeModal>
  )
})
