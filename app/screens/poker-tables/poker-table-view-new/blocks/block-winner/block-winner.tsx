import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import { images } from '@utils'
import { CustomImage, CustomLottieView } from '@components'
import { styles } from './block-winner.styles'
import { animateTiming } from '../common/common'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE, Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

import lottieWinNormal from '../../../poker-table-view/blocks/block-winner/assets/winner-lottie.json'
import lottieWinButton from '../../../poker-table-view/blocks/block-winner/assets/win-the-button-lottie.json'
import { getPointCoordinates } from '../../import/use-game-points-native'
import Rive, { Alignment, Fit, RiveRef } from 'rive-react-native'
import { useStores } from '@models'

const RIVE_WINNER_URL = "https://mobile.alphabetabox.com/config/assets/animations/rive/winner-animation-stars-v2.riv"

export interface BlockWinnerProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  style?: StyleProp<ViewStyle>
}

export interface BlockWinnerRef {
  show: (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  jump: (toSeatId: number, showImmediately?: boolean) => void
  reset: (animate?: boolean) => Promise<void>
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockWinner = forwardRef((props: BlockWinnerProps, ref: ForwardedRef<BlockWinnerRef>) => {

  const { point, visible = false, duration: DURATION } = props
  const store = useStores()

  const lottieRef = useRef(null)
  const glowRef = useRef(null)
  const containerRef = useRef(null)
  const riveRef = useRef<RiveRef>(null)
  const IS_RIVE = store.AppStaticConfigStore.riveAnimations
  const winnerAnimationRef = IS_RIVE ? riveRef : lottieRef

  const visibility = useSharedValue(visible ? 1 : 0)
  const amountValue = useSharedValue(null)

  const glowSource = images['image_winner_top_glow']

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

    return {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: visibility.value },
      ],
    }
  })

  const amountProps = useAnimatedProps(() => {
    return {
      text: `${amountValue.value}`,
      opacity: [0, '0', '0BB'].includes(amountValue.value) ? 0 : 1
    } as any
  }, [])

  const resetSpinningState = useRef(() => {
    winnerAnimationRef?.current?.pause()
    winnerAnimationRef?.current?.reset()
  }).current

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean) => {

      // Sync with player bump animate
      const delay = DURATION.BANK_CHIPS_WIN_MERGE + DURATION.BANK_CHIPS_WIN_DISTRIBUTE

      amountValue.value = amount

      resetSpinningState()

      if (!IS_RIVE) {
        lottieRef?.current?.setNativeProps({
          sourceJson: JSON.stringify(isWinTheButton ? lottieWinButton : lottieWinNormal),
          transform: [{ scale: isWinTheButton ? 0.96 : 1.25 }],
        })
      }

      glowRef.current?.setNativeProps({
        display: isWinTheButton ? 'none' : 'flex',
        style: { position: isWinTheButton ? 'relative' : 'absolute' }
      })

      containerRef.current?.setNativeProps({
        zIndex: isWinTheButton ? Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON : Z_INDEX_BLOCKS.WINNER_IMAGE
      })

      point.seatId = seatId

      visibility.value = 0

      winnerAnimationRef?.current?.play()
      await animateTiming(visibility, 1, animate && { delay, duration: DURATION.WINNER_SHOW })
      await animateTiming(visibility, 0, { duration: DURATION.WINNER_HIDE, delay: DURATION.WINNER_PARTICLES - DURATION.WINNER_SHOW - delay })

      resetSpinningState()

    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.WINNER_HIDE })
      resetSpinningState()
    },

    reset: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      resetSpinningState()
    },

    jump: (seatId: number, showImmediately = false) => {
      point.seatId = seatId
      if (showImmediately)
        visibility.value = 1
    },

  }))

  return (
    <Animated.View ref={containerRef} style={[styles.Container, containerStyle]} pointerEvents={'none'}>
      <AnimatedTextInput style={styles.Amount} animatedProps={amountProps} editable={false} underlineColorAndroid={null}/>
      <CustomImage ref={glowRef} style={styles.Backer} resizeMode={'contain'} source={glowSource} />
      {
        IS_RIVE
          ? <Rive
              ref={riveRef}
              fit={Fit.Contain}
              alignment={Alignment.Center}
              style={styles.RiveUrl}
              url={RIVE_WINNER_URL}
              autoplay={false}
            />
          : <CustomLottieView style={styles.LottieContainer} ref={lottieRef} source={undefined} loop={true} />
      }
    </Animated.View>
  )

})

export interface BlockWinnersProps {
  ref?: Ref<BlockWinnersRef>,
  duration: DURATION_TYPE
  points: PlayerPoints
}

export interface BlockWinnersRef {
  getByIndex: (winnerIndex: number) => BlockWinnerRef
  getAll: () => BlockWinnerRef[]
}

export const BlockWinners = forwardRef((props: BlockWinnersProps, ref: Ref<BlockWinnersRef>) => {

  const { points, duration } = props

  const winnerRefs = useRef<BlockWinnerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (winnerIndex) => winnerRefs.current[winnerIndex],
    getAll: () => winnerRefs.current,
  }))

  return (
    <>
      {points.winners.map((point, index) => (
        <BlockWinner key={`winner-${index}`} duration={duration} ref={(ref) => { winnerRefs.current[index] = ref }} point={point} />
      ))}
    </>
  )

})
