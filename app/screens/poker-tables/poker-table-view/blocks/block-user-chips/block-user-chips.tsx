import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, TextInput, TextInputProps, ViewStyle } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { BET_CHIP_AMOUNT_WIDTH, BET_CHIP_WIDTH, styles } from './block-user-chips.style'
import Animated, { AnimateStyle, SharedValue, useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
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
  style?: StyleProp<AnimateStyle<StyleProp<ViewStyle>>>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)
const chipImageSource = images['image_chip_default']

export const BlockUserChip: React.FunctionComponent<BlockUserChipProps> = forwardRef((props, ref) => {
  const { style, point, blocksNotInitialized } = props

  const [isBB, setIsBB] = useState(false)
  const bankRef = useRef({
    amount: '',
    isBB: false
  })

  const amountText = useSharedValue<string>('', true)
  const betProgress = useSharedValue<number>(0, true) // 0-1 -BET, 1-2 BUMP

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const translateX = coords.translateX
    const translateY = coords.translateY

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: betProgress.value,
      transform: [
        { translateX },
        { translateY },
        { scale: betProgress.value },
      ],
    } : {
      opacity: betProgress.value,
      translateX,
      translateY,
      scaleX: betProgress.value,
      scaleY: betProgress.value,
    }
  })

  const amountStyle = useAnimatedStyle(() => {
    const translateX = !betProgress.value ? BET_CHIP_WIDTH : 0
    return Device.isIOS || blocksNotInitialized.value
      ? { transform: [{ translateX }] }
      : { translateX }
  })

  const chipStyle = useAnimatedStyle(() => {
    const translateX = !betProgress.value ? BET_CHIP_AMOUNT_WIDTH : 0
    return Device.isIOS || blocksNotInitialized.value
      ? { transform: [{ translateX }] }
      : { translateX }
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
  collectChips: (play: any) => void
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

  useImperativeHandle(ref, () => ({
    betChips: async (animate = true, chips = []) => {
      if (!chips?.length) return

      await Promise.all(
        chips.map(async ({ seatId, amount }) => {
          const chipRef = chipsRefs.current[seatId]

          if (!chipRef) {
            return null
          }

          const currentAmount = chipRef.getAmount()
          chipRef.setAmount(amount)
          if (currentAmount && currentAmount !== amount) {
            await animateTiming(chipRef.betProgress, 1.1, animate && { duration: duration.USER_CHIPS_BUMP })
            chipRef.betProgress.value = 1
            return
          }
          chipRef.betProgress.value = 1
        })
      )
    },

    collectChips: (play) => {
      let playSound = false
      chipsRefs.current?.forEach((chipRef) => {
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
        ref={(ref) => { chipsRefs.current[index] = ref }}
        blocksNotInitialized={blocksNotInitialized}
      />
    )
  })

  return (<>{components}</>)
})
