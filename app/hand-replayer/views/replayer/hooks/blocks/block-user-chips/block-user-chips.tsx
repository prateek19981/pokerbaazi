import { CustomReanimatedTextInput } from '@components'
import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { AnimatedStyle, Extrapolation, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ReanimatedCustomImage } from '../../../../../components'
import { animateTiming, images } from '../../../../../utils'
import { AnimatedPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { BET_CHIP_AMOUNT_WIDTH, BET_CHIP_WIDTH, styles } from './block-user-chips.style'

export interface BlockUserChipRef {
  betProgress: SharedValue<number>
  getAmount: () => number | null
  setAmount: (amount: number) => void
}

export interface BlockUserChipProps {
  ref?: Ref<BlockUserChipRef>
  point: AnimatedPoint
  collectProgress: SharedValue<number>
  style?: StyleProp<AnimatedStyle<StyleProp<ViewStyle>>>
}

export const BlockUserChip: React.FunctionComponent<BlockUserChipProps> = forwardRef((props, ref) => {
  const { style, collectProgress, point } = props

  const chipImageSource = images['image_chip_default']

  const amountValue = useRef<number | null>(null)
  const amountRef = useRef<any>(null)
  const betProgress = useSharedValue<number>(0) // 0-1 -BET, 1-2 BUMP

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline, spreadingTimeline)

    const opacity = interpolate(betProgress.value - collectProgress.value, [0, 0.75, 1], [0, 0, 1], Extrapolation.CLAMP)
    const scale = interpolate(betProgress.value, [1, 1.5, 2], [1, 1.1, 1], Extrapolation.CLAMP)
    const offset = collectProgress.value * (BET_CHIP_AMOUNT_WIDTH / 2)
    const translateX = coords.translateX
    const translateY = coords.translateY

    return {
      opacity,
      transform: [{ translateX }, { translateY }, { translateX: offset }, { scale }],
    }
  }, [params, betProgress, collectProgress])

  const amountStyle = useAnimatedStyle(() => {
    const opacity = interpolate(betProgress.value, [0, 1], [0, 1], Extrapolation.CLAMP)
    const scale = interpolate(betProgress.value, [0, 1], [0.8, 1], Extrapolation.CLAMP)
    const translateX = interpolate(betProgress.value, [0, 1], [BET_CHIP_WIDTH, 0], Extrapolation.CLAMP)
    const offset = collectProgress.value * (-1 * BET_CHIP_WIDTH)

    return {
      opacity,
      transform: [{ translateX: translateX + offset }, { scale }],
    }
  }, [betProgress, collectProgress])

  const chipStyle = useAnimatedStyle(() => {
    const translateX = interpolate(betProgress.value, [0, 1], [BET_CHIP_AMOUNT_WIDTH, 0], Extrapolation.CLAMP)

    return {
      opacity: betProgress.value,
      transform: [{ translateX }],
    }
  }, [betProgress, collectProgress])

  useImperativeHandle(ref, () => ({
    betProgress,

    getAmount: () => amountValue.current,

    setAmount: (amount: number) => {
      if (amountValue.current !== amount && amount !== 0) {
        amountValue.current = amount
        amountRef?.current?.setNativeProps({ text: `${amount}` })
      }
    },
  }))

  return (
    <Animated.View style={[styles.Container, containerStyle, style]}>
      <ReanimatedCustomImage style={[styles.Chip, chipStyle]} source={chipImageSource} />
      <CustomReanimatedTextInput pointerEvents={'none'} ref={amountRef} style={[styles.Amount, amountStyle]} editable={false} />
    </Animated.View>
  )
})

interface Seat {
  seatId: number
  amount: number
}

export interface BlockUserChipsRef {
  betChips: (animate: boolean, seats: Seat[]) => Promise<void>
  collectChips: (animate: boolean) => Promise<void>
  reset: () => void
}

export interface BlockUserChipsProps {
  ref?: Ref<BlockUserChipsRef>
  duration: DURATION_TYPE
  chips: any
}

export const BlockUserChips: React.FunctionComponent<BlockUserChipsProps> = forwardRef((props, ref) => {
  const { chips, duration } = props

  const chipsRefs = useRef<BlockUserChipRef[]>([])
  const collectProgress = useSharedValue<number>(0)

  useImperativeHandle(ref, () => ({
    betChips: async (animate = true, chips = []) => {
      if (!chips?.length) return

      await Promise.all(
        chips.map(async ({ seatId, amount }) => {
          const chipRef = chipsRefs.current[seatId]

          if (!chipRef) return null

          const currentAmount = chipRef.getAmount()

          chipRef.setAmount(amount)

          if (Number(amount) === 0) {
            chipRef.betProgress.value = 0
            return null
          }

          if (currentAmount && currentAmount !== amount) {
            await animateTiming(chipRef.betProgress, 2, animate && { duration: duration.USER_CHIPS_BUMP })
            chipRef.betProgress.value = 1
            return null
          }
          chipRef.betProgress.value = 1
          return null
        }),
      )
    },

    collectChips: async (animate = true) => {
      animateTiming(collectProgress, 1, animate && { duration: duration.USER_CHIPS_COLLECTION / 2 })
      collectProgress.value = 0
      chipsRefs.current.forEach(async (chipRef) => {
        if (chipRef?.betProgress) {
          chipRef.betProgress.value = 0
        }
        chipRef?.setAmount(0)
      })
    },

    reset: () => {
      collectProgress.value = 0
      chipsRefs.current.forEach((chipRef) => {
        if (chipRef?.betProgress) {
          chipRef.betProgress.value = 0
        }
        chipRef?.setAmount(0)
      })
    },
  }))

  const components = chips.map((point, index) => {
    const key = `block-bet-chip-${index}`

    return (
      <BlockUserChip
        key={key}
        point={point}
        collectProgress={collectProgress}
        ref={(ref: any) => {
          chipsRefs.current[index] = ref
        }}
      />
    )
  })

  return <>{components}</>
})
