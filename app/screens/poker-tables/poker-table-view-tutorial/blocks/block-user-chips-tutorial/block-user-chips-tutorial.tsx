import React, { Ref, forwardRef, useImperativeHandle, useRef, useState, memo } from 'react'
import { ViewStyle, StyleProp, TextInput } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-tutorial.config'
import { styles, BET_CHIP_WIDTH, BET_CHIP_AMOUNT_WIDTH } from './block-user-chips-tutorial.style'
import Animated, { SharedValue, AnimateStyle, Extrapolate, useAnimatedStyle, useSharedValue, interpolate } from 'react-native-reanimated'
import { Device, images, animateTiming } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { ReanimatedCustomImage } from '@components'

export interface BlockUserChipTutorialRef {
  betProgress: SharedValue<number>,
  getAmount: () => number
  setAmount: (amount: number) => void
  setNumOfChips: (numOfChips: number) => void
}

export interface BlockUserChipTutorialProps {
  ref?: Ref<BlockUserChipTutorialRef>,
  point: AnimatedPoint,
  collectProgress: SharedValue<number>,
  style?: StyleProp<AnimateStyle<StyleProp<ViewStyle>>>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

interface RenderChipProps {
  numOfChips: number
}

const CHIPS_STYLE = {
  '1': {
    translateX: 0,
    translateY: 0,
    zIndex: 8
  },
  '2': {
    translateX: -8 * Device.tableScale,
    translateY: 0,
    zIndex: 1
  },
  '3': {
    translateX: -32 * Device.tableScale,
    translateY: -8 * Device.tableScale,
    zIndex: 10
  },
  '4': {
    translateX: -40 * Device.tableScale,
    translateY: -8 * Device.tableScale,
    zIndex: 5
  }
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockUserChipTutorial: React.FunctionComponent<BlockUserChipTutorialProps> = forwardRef((props, ref) => {
  const { style, collectProgress, point, blocksNotInitialized } = props

  const chipImageSource = images['image_chip_default']

  const amountValue = useRef<number>(null)
  const amountRef = useRef(null)
  const betProgress = useSharedValue<number>(0, true) // 0-1 -BET, 1-2 BUMP
  const [numOfChips, setNumOfChips] = useState<number>(1)

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftActual = point.seatShiftActual
  const seatShiftTarget = point.seatShiftTarget
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const ChipStyle = (chipNum) => useAnimatedStyle(() => {
    const rotate = interpolate(betProgress.value - collectProgress.value, [0, 1], [180, 0], Extrapolate.CLAMP)
    const translateX = interpolate(betProgress.value, [0, 1], [BET_CHIP_AMOUNT_WIDTH, 0], Extrapolate.CLAMP)
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: betProgress.value,
      transform: [
        { translateX: translateX + CHIPS_STYLE[chipNum].translateX },
        { translateY: CHIPS_STYLE[chipNum].translateY },
        { rotate: `${rotate}deg` },
      ],
      zIndex: CHIPS_STYLE[chipNum].zIndex
    } : {
      opacity: betProgress.value,
      translateX: translateX + CHIPS_STYLE[chipNum].translateX,
      translateY: CHIPS_STYLE[chipNum].translateY,
      zIndex: CHIPS_STYLE[chipNum].zIndex
    }
  })

  const RenderChips = (props: RenderChipProps) => {
    const { numOfChips } = props
    const items = new Array(numOfChips).fill('')

    return (
      <>
        {items.map((_, index) => {
          return <ReanimatedCustomImage key={index} pointerEvents={'none'} style={[styles.Chip, ChipStyle(index + 1)]} source={chipImageSource} />
        })}
      </>
    )
  }

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      params.value,
      seatShiftActual,
      seatShiftTarget,
      seatShiftTimeline,
      spreadingTimeline,
    )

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

  useImperativeHandle(ref, () => ({
    betProgress,

    getAmount: () => amountValue.current,

    setAmount: (amount: number) => {
      if (amountValue.current !== amount) {
        amountValue.current = amount
        amountRef?.current?.setNativeProps({ text: `${amount}` })
      }
    },

    setNumOfChips: (numOfChips: number) => {
      setNumOfChips(numOfChips)
    }

  }))

  return (
    <>
      <Animated.View style={[styles.Container, containerStyle, style]}>
        <RenderChips numOfChips={numOfChips}/>
        <AnimatedTextInput pointerEvents={'none'} ref={amountRef} style={[styles.Amount, amountStyle]} editable={false} underlineColorAndroid={null}/>
      </Animated.View>
    </>
  )
})

interface Seat {
  seatId: number
  amount: number
  numOfChips: number
}

export interface BlockUserChipsTutorialRef {
  betChips: (animate: boolean, seats: Seat[]) => Promise<void>
  collectChips: (animate: boolean) => Promise<void>
  reset: () => void
}

export interface BlockUserChipsTutorialProps {
  ref?: Ref<BlockUserChipsTutorialRef>
  duration: DURATION_TYPE
  points: PlayerPoints,
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockUserChipsTutorial: React.FunctionComponent<BlockUserChipsTutorialProps> = forwardRef((props, ref) => {
  const {
    points,
    duration,
    blocksNotInitialized,
  } = props

  const chipsRefs = useRef<BlockUserChipTutorialRef[]>([])
  const collectProgress = useSharedValue<number>(0, true)

  useImperativeHandle(ref, () => ({
    betChips: async (animate = true, chips = []) => {
      if (!chips?.length) return

      await Promise.all(
        chips.map(async ({ seatId, amount, numOfChips }) => {

          const chipRef = chipsRefs.current[seatId]

          if (!chipRef) return null

          // eslint-disable-next-line eqeqeq
          if (amount == 0) {
            chipRef.betProgress.value = 0
            chipRef.setAmount(0)
            return
          }

          const currentAmount = chipRef.getAmount()

          chipRef.setAmount(amount)
          chipRef.setNumOfChips(numOfChips)

          if (currentAmount && currentAmount !== amount) {
            await animateTiming(chipRef.betProgress, 2, animate && { duration: duration.USER_CHIPS_BUMP })
            chipRef.betProgress.value = 1
            return
          }

          // const durationBet = duration.USER_CHIPS_BET
          chipRef.betProgress.value = 1
        })
      )
    },

    collectChips: async (animate = true) => {
      await animateTiming(collectProgress, 1, animate && { duration: duration.USER_CHIPS_COLLECTION / 2 })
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
      chipsRefs.current.forEach(chipRef => {
        if (chipRef?.betProgress) {
          chipRef.betProgress.value = 0
        }
        chipRef?.setAmount(0)
      })
    },

    resetCurrentUserChips: (index) => {
      chipsRefs.current[index].betProgress.value = 0
      chipsRefs.current[index].setAmount(0)
    },
  }))

  const components = points.chips.map((point, index) => {
    const key = `block-bet-chip-${index}`

    return (
      <BlockUserChipTutorial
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
