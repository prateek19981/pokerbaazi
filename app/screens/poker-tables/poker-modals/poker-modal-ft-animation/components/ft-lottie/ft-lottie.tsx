import { CustomLottieView, CustomLottieViewRef, CustomView } from '@components'
import { FC, useEffect, useRef } from 'react'
import { styles } from './ft-lottie.styles'
import { Lotties, SoundAssets } from '@assets'
import { ExpoAudioPlayer, Sound } from '@utils'
import Reanimated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  SharedValue,
  useAnimatedStyle
} from 'react-native-reanimated'
import { Logger } from '@baazi-games/rn-services-logger'
import { useStores } from '@models'
import { PokerTableViewNew } from '../../../../../../models/poker-tables/poker-table-view-new'
import {
  FT_LOTTIE_BG_COLOR_RANGE,
  FT_LOTTIE_OPACITY_OUTPUT_RANGE,
  FTInputRange
} from '../../poker-modal-ft-animation.props'

interface IFTLottieProps {
  animVal: SharedValue<number>
  onAnimationAssetsLoaded: () => void
  table: PokerTableViewNew
}

export const FTLottie: FC<IFTLottieProps> = (props) => {
  const { animVal, onAnimationAssetsLoaded, table } = props
  const store = useStores()
  const lottieRef = useRef<CustomLottieViewRef>(null)
  const ftSoundRef = useRef<Sound>(undefined)
  const loadingState = useRef({
    isLottieLoaded: false,
    isSoundLoaded: false
  }).current

  const animContainerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(animVal.value, FTInputRange, FT_LOTTIE_OPACITY_OUTPUT_RANGE, Extrapolation.CLAMP),
    backgroundColor: interpolateColor(animVal.value, FTInputRange, FT_LOTTIE_BG_COLOR_RANGE)
  }), [])

  const playFTSound = useRef(async () => {
    try {
      if (table?.isSoundAllowed && !store.isAppMinimized && ftSoundRef.current) {
        await ftSoundRef.current?.playAsync?.()
      }
    } catch (error) {
      Logger.error(`Error FTLottie::playFTSound - error - ${JSON.stringify(error)}`, error)
    }
  }).current

  const startFTAnimation = useRef(() => {
    if (loadingState.isLottieLoaded && loadingState.isSoundLoaded) {
      onAnimationAssetsLoaded()
      lottieRef.current?.play()
      playFTSound()
    }
  }).current

  const loadFTSound = useRef(async () => {
    try {
      if (table?.isSoundAllowed && !store.isAppMinimized) {
        const soundObject = await ExpoAudioPlayer.loadSound(SoundAssets.ft.uri, false, false)
        ftSoundRef.current = soundObject?.sound
      }
      loadingState.isSoundLoaded = true
      startFTAnimation()
    } catch (error) {
      Logger.error(`Error FTLottie::loadFTSound - error - ${JSON.stringify(error)}`, error)
    }
  }).current

  const onLottieLoaded = useRef(() => {
    loadingState.isLottieLoaded = true
    startFTAnimation()
  }).current

  useEffect(() => {
    loadFTSound()
    return (): void => {
      ftSoundRef.current?.stopAsync()
    }
  }, [])

  return (
    <Reanimated.View style={[styles.MainContainer, animContainerStyle]} pointerEvents={'none'}>
      <CustomView style={styles.InnerContainer}>
        <CustomLottieView
          ref={lottieRef}
          style={styles.Lottie}
          source={Lotties.FTStart}
          autoPlay={false}
          loop={false}
          onAnimationLoaded={onLottieLoaded}
        />
      </CustomView>
    </Reanimated.View>
  )
}
