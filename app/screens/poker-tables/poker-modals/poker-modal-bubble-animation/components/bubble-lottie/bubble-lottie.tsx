import { Lotties, SoundAssets } from '@assets'
import { Logger } from '@baazi-games/rn-services-logger'
import { CustomLottieView, CustomLottieViewRef } from '@components'
import { useStores } from '@models'
import { ExpoAudioPlayer } from '@utils'
import { Sound } from 'expo-av/build/Audio'
import { FC, useEffect, useRef } from 'react'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { PokerTableViewNew } from '../../../../../../models/poker-tables/poker-table-view-new'
import { BUBBLE_LOTTIE_OPACITY_OUTPUT_RANGE, BubbleAnimInputRange } from '../../poker-modal-bubble-animation.props'
import { styles } from './bubble-lottie.styles'

export interface IBubbleLottieProps {
  animVal: SharedValue<number>
  onAnimationAssetsLoaded: () => void
  onLottieFailure: () => void
  table: PokerTableViewNew
}

export const BubbleLottie: FC<IBubbleLottieProps> = (props) => {
  const { animVal, onAnimationAssetsLoaded, onLottieFailure, table } = props
  const store = useStores()
  const lottieRef = useRef<CustomLottieViewRef>(null)
  const bubbleSoundRef = useRef<Sound>(undefined)
  const loadingState = useRef({
    isLottieLoaded: false,
    isSoundLoaded: false
  }).current

  const animContainerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(animVal.value, BubbleAnimInputRange, BUBBLE_LOTTIE_OPACITY_OUTPUT_RANGE, Extrapolation.CLAMP)
  }), [])

  const playBubbleSound = useRef(async (): Promise<void> => {
    try {
      if (table?.isSoundAllowed && !store.isAppMinimized && bubbleSoundRef.current) {
        await bubbleSoundRef.current?.playAsync?.()
      }
    } catch (error) {
      Logger.error(`Error BubbleLottie::playBubbleSound - error - ${JSON.stringify(error)}`, error)
    }
  }).current

  const startITMAnimation = useRef(() => {
    if (loadingState.isLottieLoaded && loadingState.isSoundLoaded) {
      onAnimationAssetsLoaded()
      lottieRef.current?.play()
      playBubbleSound()
    }
  }).current

  const loadBubbleSound = useRef(async (): Promise<void> => {
    try {
      if (table?.isSoundAllowed && !store.isAppMinimized) {
        const soundObject = await ExpoAudioPlayer.loadSound(SoundAssets.bubblePhase.uri, false, false)
        bubbleSoundRef.current = soundObject?.sound
      }
      loadingState.isSoundLoaded = true
      startITMAnimation()
    } catch (error) {
      Logger.error(`Error BubbleLottie::loadBubbleSound - error - ${JSON.stringify(error)}`, error)
    }
  }).current

  const onLottieLoaded = useRef(() => {
    loadingState.isLottieLoaded = true
    startITMAnimation()
  }).current

  const onLottieError = useRef((error: string) => {
    loadingState.isLottieLoaded = false
    onLottieFailure?.()
    Logger.error(`Error BubbleLottie::onLottieFailure - error - ${JSON.stringify(error)}`, error)
  }).current

  useEffect(() => {
    loadBubbleSound()
    return (): void => {
      bubbleSoundRef.current?.stopAsync()
    }
  }, [])

  return (
    <Reanimated.View style={[styles.MainContainer, animContainerStyle]}>
      <CustomLottieView
        ref={lottieRef}
        style={styles.Lottie}
        source={Lotties.BubblePhaseStart}
        autoPlay={false}
        loop={false}
        onAnimationLoaded={onLottieLoaded}
        onAnimationFailure={onLottieError}
      />
    </Reanimated.View>
  )
}
