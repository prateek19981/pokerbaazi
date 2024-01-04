import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, TextInput, TextInputProps, ViewStyle } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { styles } from './block-user-chips.style'
import Animated, { AnimateStyle, SharedValue, useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Device, images } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomImage, CustomText } from '@components'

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
  const { point, blocksNotInitialized } = props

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
      ],
    } : {
      opacity: betProgress.value,
      translateX,
      translateY,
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
    <Animated.View style={[styles.Container, containerStyle]}>
      <CustomImage pointerEvents={'none'} style={styles.Chip} source={chipImageSource} />
      <AnimatedTextInput pointerEvents={'none'} animatedProps={textAnimatedProps} style={styles.Amount} editable={false} underlineColorAndroid={null}>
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
  betChips: (seats: Seat[]) => void
  collectChips: (play: any) => void
  reset: () => void
}

export interface BlockUserChipsProps {
  ref?: Ref<BlockUserChipsRef>
  points: PlayerPoints,
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockUserChips: React.FunctionComponent<BlockUserChipsProps> = forwardRef((props, ref) => {
  const { points, blocksNotInitialized } = props

  const chipsRefs = useRef<BlockUserChipRef[]>([])

  useImperativeHandle(ref, () => ({
    betChips: (chips = []) => {
      if (!chips?.length) return
      chips.forEach(({ seatId, amount }) => {
        const chipRef = chipsRefs.current[seatId]
        if (chipRef) {
          chipRef.setAmount(amount)
          chipRef.betProgress.value = 1
        }
      })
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
