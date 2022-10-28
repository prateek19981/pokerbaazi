import React, { forwardRef, useRef, useImperativeHandle, ForwardedRef, Ref } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, useAnimatedProps, interpolate } from 'react-native-reanimated'
import { StyleProp, View, TextInput, ViewStyle } from 'react-native'
import { images } from '@utils'
import { CustomLottieView } from '@components'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { styles } from './block-winner.styles'
import { animateTiming } from '../common/common'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE, Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

import lottieWinNormal from '../../../poker-table-view/blocks/block-winner/assets/winner-lottie.json'
import lottieWinButton from '../../../poker-table-view/blocks/block-winner/assets/win-the-button-lottie.json'
import { getPointCoordinates } from '../../import/use-game-points-native'

export interface BlockWinnerProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  style?: StyleProp<ViewStyle>
}

export interface BlockWinnerRef {
  show: (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean, types: string[]) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  jump: (toSeatId: number, showImmediately?: boolean) => void
  reset: (animate?: boolean) => Promise<void>
}

const VISIBILITY_SCALE = 0.75
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)
const ReanimatedLottieView = Animated.createAnimatedComponent(CustomLottieView)

export const BlockWinner = forwardRef((props: BlockWinnerProps, ref: ForwardedRef<BlockWinnerRef>) => {

  const { point, visible = false, duration: DURATION } = props

  const lottieRef = useRef(null)

  const visibility = useSharedValue(visible ? 1 : 0)
  const amountValue = useSharedValue(null)
  const theButton = useSharedValue(null)
  const typesValue = useSharedValue([])

  const dividerSource = images['image_winner_divider']
  const backgroundSource = images['image_winner_background']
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
        { scale: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]) },
      ],
    }
  })

  const lottieStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: theButton.value ? 0.96 : 1.15 }
      ],
    }
  }, [])

  const backerStyle = useAnimatedStyle(() => {
    return {
      opacity: theButton.value ? 0 : 1
    }
  }, [])

  const containerProps = useAnimatedProps(() => {
    return {
      zIndex: theButton.value ? Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON : Z_INDEX_BLOCKS.WINNER_IMAGE
    } as any
  }, [])

  const amountProps = useAnimatedProps(() => {
    return {
      text: `${amountValue.value}`,
      opacity: [0, '0', '0BB'].includes(amountValue.value) ? 0 : 1
    } as any
  }, [])

  const typesProps = useAnimatedProps(() => {
    return {
      text: typesValue.value.filter(type => type && type.length).join('\n'),
      opacity: typesValue.value.length ? 1 : 0
    } as any
  }, [])

  const resetSpinningState = () => {
    lottieRef.current?.pause()
    lottieRef.current?.reset()
  }

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean, types: []) => {

      // Sync with player bump animate
      const delay = DURATION.WINNER_DELAY

      amountValue.value = amount
      typesValue.value = types

      theButton.value = isWinTheButton

      lottieRef.current?.setNativeProps({
        sourceJson: JSON.stringify(isWinTheButton ? lottieWinButton : lottieWinNormal),
        style: isWinTheButton ? {} : { transform: [{ scale: 1.25 }] },
      })

      point.seatId = seatId

      lottieRef.current.play()

      visibility.value = 0

      await animateTiming(visibility, 1, animate && { delay, duration: DURATION.WINNER_SHOW })
      await animateTiming(visibility, 0, { duration: DURATION.WINNER_HIDE, delay: DURATION.WINNER_PARTICLES - DURATION.WINNER_SHOW })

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
    <Animated.View animatedProps={containerProps} style={[styles.Container, containerStyle]} pointerEvents={'none'}>
      <AnimatedTextInput style={styles.Amount} animatedProps={amountProps} editable={false} underlineColorAndroid={null}/>
      <ReanimatedFastImage style={[styles.Backer, backerStyle]} resizeMode={'contain'} source={glowSource} />
      <ReanimatedLottieView style={[styles.LottieContainer, lottieStyle]} ref={lottieRef} source={undefined} loop={true} />
      <View style={styles.TypesContainer}>
        <ReanimatedFastImage style={styles.TypesBackground} resizeMode={'stretch'} source={backgroundSource} />
        <AnimatedTextInput style={styles.Types} animatedProps={typesProps} editable={false} multiline={true} numberOfLines={2} underlineColorAndroid={null}/>
        <ReanimatedFastImage style={styles.TypesDivider} source={dividerSource} />
      </View>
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
