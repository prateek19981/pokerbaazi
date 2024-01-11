import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { styles } from './my-bad-beats.styles'
import {
  CustomImageBackground,
  CustomLottieView,
  CustomText,
  CustomTouchableOpacity,
  CustomVideo,
  Icon,
} from '@components'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  PLOTLINE_EVENTS,
  animateTiming,
  images,
  trackPlotlineEvent,
  TRACK_EVENTS,
  trackEventCleverTapWithJustExtraParams,
} from '@utils'
import { Sentry } from '@baazi-games/rn-services-sentry'
import { useNavigation } from '@react-navigation/native'
import { AnimatedNumberWithImagesComponent } from '../animated-numbers-with-images'
import { GIVEN_NUMBER_IMAGES, RECIEVED_NUMBER_IMAGES } from '../../bad-beat-counter.constants'
import BBCUnlockLottie from './assets/bbc-unlock-lottie.json'
import Animated, { useAnimatedStyle, useSharedValue, Easing } from 'react-native-reanimated'
import { BadBeatType } from '../bad-beat-hand-list-header/bad-beat-hand-list-header'
import CounterVideo from '../../assets/counter_animation.mp4'

interface MyBadBeatProps {}

const UnlockAnimationLottieView = ({ onLottiePlayed, totalBadBeatsGiven, totalBadBeatsReceived }) => {
  const shouldAutoPlayLottie = totalBadBeatsGiven || totalBadBeatsReceived
  const textFadeOutValue = useSharedValue(1)
  const textFadeOutStyle = useAnimatedStyle(() => {
    return {
      opacity: textFadeOutValue.value,
    }
  }, [])

  useEffect(() => {
    (async () => {
      if (shouldAutoPlayLottie) {
        await animateTiming(textFadeOutValue, 0, { duration: 5000, easing: Easing.linear })
      }
    })()
  }, [shouldAutoPlayLottie])

  return (
    <CustomImageBackground
      source={images['image_bad_beat_blur_bg']}
      resizeMode={'contain'}
      style={[styles.Container, styles.LottieContainer]}
    >
      <CustomLottieView
        onAnimationFinish={onLottiePlayed}
        style={styles.Lottie}
        source={BBCUnlockLottie}
        autoPlay={shouldAutoPlayLottie}
        loop={false}
      />
      <Animated.View style={[styles.BadBeatHintContainer, textFadeOutStyle]}>
        <CustomText style={styles.BadBeatHintText}>{translate('badBeatCounter.myBadBeatsHint')}</CustomText>
      </Animated.View>
    </CustomImageBackground>
  )
}

export const MyBadBeats: React.FC<MyBadBeatProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const videoRef = useRef(null)
  const [videoPlaceholderVisible, setVideoPlaceholderVisible] = useState(false)
  const { recentBadBeatsGiven, recentBadBeatsReceived, totalBadBeatsGiven, totalBadBeatsReceived } = store.BadBeatCounterStore

  const onLoad = useRef(() => {
    videoRef.current?.playAsync()
  }).current

  const onError = useRef((err: any) => {
    Sentry.log(`Bad Beat video error -`, err)
    setVideoPlaceholderVisible(true)
  }).current

  const handleViewAllBadBeatsPress = (badBeatType: BadBeatType) => {
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.MY_BAD_BEATS_CLICKED, store.AuthStore, { source: badBeatType }, true, false)
    navigation.navigate('MyBadBeatList', {
      recentBadBeatsGiven,
      recentBadBeatsReceived,
      badBeatType,
    })
  }
  const onLottiePlayed = () => {
    store.AppStateStore.setIsBadBeatsUnlocked(true)
    trackPlotlineEvent(PLOTLINE_EVENTS.MY_BAD_BEATS_UNLOCKED)
  }

  return store.AppStateStore.isBadBeatsUnlocked ? (
    <CustomImageBackground source={images['image_my_bad_beats_bg']} style={styles.Container} resizeMode={'contain'}>
      {!videoPlaceholderVisible && (
        <CustomVideo
        ref={videoRef}
        style={styles.Video}
        source={CounterVideo}
        isLooping={true}
        useNativeControls={false}
        onError={onError}
        shouldPlay={true}
        onLoad={onLoad}
        playInBackground={true}
        useTextureView={false}
        disableFocus={true}
        sendVideoProgressEvent={false}
      />
      )}
      <View style={styles.GivenNumbersContainer}>
        <AnimatedNumberWithImagesComponent prevValue={0} value={totalBadBeatsGiven} height={47} numberImages={GIVEN_NUMBER_IMAGES} />
      </View>
      <View style={styles.ReceivedNumbersContainer}>
        <AnimatedNumberWithImagesComponent prevValue={0} value={totalBadBeatsReceived} height={47} numberImages={RECIEVED_NUMBER_IMAGES} />
      </View>
      <CustomTouchableOpacity activeOpacity={0.7} style={styles.ViewAllGivenContainer} onPress={() => handleViewAllBadBeatsPress('given')}>
        <CustomText style={styles.ViewAllText}>{translate('badBeatCounter.viewAll')}</CustomText>
        <Icon name={'arrow-up'} style={styles.ArrowForward} color={colors.palette.green00C} size={16} />
      </CustomTouchableOpacity>
      <CustomTouchableOpacity
        activeOpacity={0.7}
        style={styles.ViewAllRecievedContainer}
        onPress={() => handleViewAllBadBeatsPress('received')}
      >
        <CustomText style={styles.ViewAllText}>{translate('badBeatCounter.viewAll')}</CustomText>
        <Icon name={'arrow-up'} style={styles.ArrowForward} color={colors.palette.green00C} size={16} />
      </CustomTouchableOpacity>
    </CustomImageBackground>
  ) : (
    <UnlockAnimationLottieView
      totalBadBeatsGiven={recentBadBeatsGiven?.length}
      totalBadBeatsReceived={recentBadBeatsReceived?.length}
      onLottiePlayed={onLottiePlayed}
    />
  )
})
