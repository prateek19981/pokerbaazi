import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, TextInput, TextInputProps, ViewStyle } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { BET_CHIP_AMOUNT_WIDTH, BET_CHIP_WIDTH, styles } from './block-user-chips.style'
import Animated, {
  AnimateStyle,
  Extrapolate,
  interpolate,
  SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'
import { animateTiming, Device, images } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomText, ReanimatedCustomImage } from '@components'

export interface BlockUserChipRef {
  betProgress: SharedValue<number>,
  getAmount: () => string
  setAmount: (amount: string, reset?: boolean) => void
}

export interface BlockUserChipProps {
  ref?: Ref<BlockUserChipRef>,
  point: AnimatedPoint,
  collectProgress: SharedValue<number>,
  style?: StyleProp<AnimateStyle<StyleProp<ViewStyle>>>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockUserChip: React.FunctionComponent<BlockUserChipProps> = forwardRef((props, ref) => {
  const { style, collectProgress, point, blocksNotInitialized } = props

  const chipImageSource = images['image_chip_default']

  const [isBB, setIsBB] = useState(false)
  const bankRef = useRef({
    amount: '',
    isBB: false
  })

  const amountText = useSharedValue<string>('', true)
  const betProgress = useSharedValue<number>(0, true) // 0-1 -BET, 1-2 BUMP

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftTimeline).
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    const opacity = interpolate(betProgress.value - collectProgress.value, [0, 0.75, 1], [0, 0, 1], Extrapolate.CLAMP)
    const scale = interpolate(betProgress.value, [1, 1.5, 2], [1, 1.1, 1], Extrapolate.CLAMP)
    const offset = collectProgress.value * (BET_CHIP_AMOUNT_WIDTH / 2)
    const translateX = coords.translateX
    const translateY = coords.translateY

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { translateX: offset },
        { scale },
      ],
    } : {
      opacity,
      translateX: translateX + offset,
      translateY,
      scaleX: scale,
      scaleY: scale,
    }
  })

  const amountStyle = useAnimatedStyle(() => {
    const opacity = interpolate(betProgress.value, [0, 1], [0, 1], Extrapolate.CLAMP)
    const scale = interpolate(betProgress.value, [0, 1], [0.8, 1], Extrapolate.CLAMP)
    const translateX = interpolate(betProgress.value, [0, 1], [BET_CHIP_WIDTH, 0], Extrapolate.CLAMP)
    const offset = collectProgress.value * (-1 * BET_CHIP_WIDTH)

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [
        { translateX: translateX + offset },
        { scale },
      ]
    } : {
      opacity,
      translateX: translateX + offset,
      scaleX: scale,
      scaleY: scale,
    }
  })

  const chipStyle = useAnimatedStyle(() => {
    const translateX = interpolate(betProgress.value, [0, 1], [BET_CHIP_AMOUNT_WIDTH, 0], Extrapolate.CLAMP)

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: betProgress.value,
      transform: [
        { translateX },
      ],
    } : {
      opacity: betProgress.value,
      translateX,
    }
  })

  const textAnimatedProps = useAnimatedProps(() => {
    return { text: amountText.value } as TextInputProps
  })

  const setAmount = useRef((amount: string, reset = false) => {
    const isBB = String(amount).includes('BB')

    if (bankRef.current.amount !== amount) {
      bankRef.current.amount = amount
      amountText.value = String(amount).replace('BB', '')
    }

    if (bankRef.current.isBB !== isBB && !reset) {
      bankRef.current.isBB = isBB
      setIsBB(isBB)
    }

  }).current

  useImperativeHandle(ref, () => ({
    betProgress,
    getAmount: () => bankRef.current.amount,
    setAmount,
  }))

  return (
    <Animated.View style={[styles.Container, containerStyle, style]}>
      <ReanimatedCustomImage pointerEvents={'none'} style={[styles.Chip, chipStyle]} source={chipImageSource} />
      <AnimatedTextInput pointerEvents={'none'} animatedProps={textAnimatedProps} style={[styles.Amount, amountStyle]} editable={false} underlineColorAndroid={null}>
        {isBB ? <CustomText style={styles.AmountBB}>BB</CustomText> : null}
      </AnimatedTextInput>
    </Animated.View>
  )
})

interface Seat {
  seatId: number
  amount: string
}

export interface BlockUserChipsRef {
  betChips: (animate: boolean, seats: Seat[]) => Promise<void>
  collectChips: (animate: boolean, play: any) => Promise<void>
  reset: () => void
}

export interface BlockUserChipsProps {
  ref?: Ref<BlockUserChipsRef>
  duration: DURATION_TYPE
  points: PlayerPoints,
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockUserChips: React.FunctionComponent<BlockUserChipsProps> = forwardRef((props, ref) => {
  const {
    points,
    duration,
    blocksNotInitialized,
  } = props

  const chipsRefs = useRef<BlockUserChipRef[]>([])
  const collectProgress = useSharedValue<number>(0, true)

  useImperativeHandle(ref, () => ({
    betChips: async (animate = true, chips = []) => {
      if (!chips?.length) return

      await Promise.all(
        chips.map(async ({ seatId, amount }) => {

          const chipRef = chipsRefs.current[seatId]

          if (!chipRef) return null

          const currentAmount = chipRef.getAmount()

          chipRef.setAmount(amount)

          if (currentAmount && currentAmount !== amount) {
            await animateTiming(chipRef.betProgress, 2, animate && { duration: duration.USER_CHIPS_BUMP })
            chipRef.betProgress.value = 1
            return
          }
          // const durationBet = duration.USER_CHIPS_BET
          // await animateTiming(chipRef.betProgress, 1, animate && { duration: durationBet })
          chipRef.betProgress.value = 1
        })
      )
    },

    collectChips: async (animate = true, play) => {
      await animateTiming(collectProgress, 1, animate && { duration: duration.USER_CHIPS_COLLECTION / 2 })
      collectProgress.value = 0
      let playSound = false
      chipsRefs.current.forEach(async (chipRef) => {
        if (chipRef?.betProgress) {
          chipRef.betProgress.value = 0
        }
        const betAmount = chipRef.getAmount()
        if (betAmount && ![].includes(betAmount)) {
          playSound = true
        }
        chipRef?.setAmount('', true)
      })

      if (play && playSound) {
        play('chipCollection').then(() => {})
      }
    },

    reset: () => {
      collectProgress.value = 0
      chipsRefs.current.forEach(chipRef => {
        if (chipRef?.betProgress) {
          chipRef.betProgress.value = 0
        }
        chipRef?.setAmount('', true)
      })
    },
  }))

  const components = points.chips.map((point, index) => {
    const key = `block-bet-chip-${index}`

    return (
      <BlockUserChip
        key={key}
        point={point}
        collectProgress={collectProgress}
        ref={(ref) => { chipsRefs.current[index] = ref }}
        blocksNotInitialized={blocksNotInitialized}
      />
    )
  })

  return (<>{components}</>)
})
