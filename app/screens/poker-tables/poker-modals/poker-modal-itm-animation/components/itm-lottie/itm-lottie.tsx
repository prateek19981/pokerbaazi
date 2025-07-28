import { CustomLottieView, CustomLottieViewRef } from '@components'
import { FC, useEffect, useRef } from 'react'
import { styles } from './itm-lottie.styles'
import { Lotties, SoundAssets } from '@assets'
import { ExpoAudioPlayer } from '@utils'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { ITM_LOTTIE_OPACITY_OUTPUT_RANGE, ITMInputRange } from '../../poker-modal-itm-animation.props'
import { Logger } from '@baazi-games/rn-services-logger'
import { Sound } from 'expo-av/build/Audio'
import { useStores } from '@models'
import { PokerTableViewNew } from '../../../../../../models/poker-tables/poker-table-view-new'

export interface IITMLottieProps {
  animVal: SharedValue<number>
  onAnimationAssetsLoaded: () => void
  table: PokerTableViewNew
}

export const ITMLottie: FC<IITMLottieProps> = (props) => {
  const { animVal, onAnimationAssetsLoaded, table } = props
  const store = useStores()
  const lottieRef = useRef<CustomLottieViewRef>(null)
  const itmSoundRef = useRef<Sound>(undefined)
  const loadingState = useRef({
    isLottieLoaded: false,
    isSoundLoaded: false
  }).current

  const animContainerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(animVal.value, ITMInputRange, ITM_LOTTIE_OPACITY_OUTPUT_RANGE, Extrapolation.CLAMP)
  }), [])

  const playITMSound = useRef(async () => {
    try {
      if (table?.isSoundAllowed && !store.isAppMinimized && itmSoundRef.current) {
        await itmSoundRef.current?.playAsync?.()
      }
    } catch (error) {
      Logger.error(`Error ITMLottie::playITMSound - error - ${JSON.stringify(error)}`, error)
    }
  }).current

  const startITMAnimation = useRef(() => {
    if (loadingState.isLottieLoaded && loadingState.isSoundLoaded) {
      onAnimationAssetsLoaded()
      lottieRef.current?.play()
      playITMSound()
    }
  }).current

  const loadITMSound = useRef(async () => {
    try {
      if (table?.isSoundAllowed && !store.isAppMinimized) {
        const soundObject = await ExpoAudioPlayer.loadSound(SoundAssets.itm.uri, false, false)
        itmSoundRef.current = soundObject?.sound
      }
      loadingState.isSoundLoaded = true
      startITMAnimation()
    } catch (error) {
      Logger.error(`Error ITMLottie::loadITMSound - error - ${JSON.stringify(error)}`, error)
    }
  }).current

  const onLottieLoaded = useRef(() => {
    loadingState.isLottieLoaded = true
    startITMAnimation()
  }).current

  useEffect(() => {
    loadITMSound()
    return (): void => {
      itmSoundRef.current?.stopAsync()
    }
  }, [])

  return (
    <Reanimated.View style={[styles.MainContainer, animContainerStyle]} pointerEvents={'none'}>
      <CustomLottieView
        ref={lottieRef}
        style={styles.Lottie}
        source={Lotties.ITMStart}
        autoPlay={false}
        loop={false}
        onAnimationLoaded={onLottieLoaded}
      />
    </Reanimated.View>
  )
}
