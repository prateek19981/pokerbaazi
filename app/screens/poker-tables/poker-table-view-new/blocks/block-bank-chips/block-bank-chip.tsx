import React, { Ref, forwardRef, useImperativeHandle, useRef } from 'react'
import { ViewStyle, StyleProp, TextInput } from 'react-native'
import Animated, { SharedValue, AnimateStyle, useAnimatedStyle, useSharedValue, interpolate, useAnimatedProps } from 'react-native-reanimated'
import { images, isNumber } from '@utils'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { styles, CHIP_SIZE, BET_CHIP_HEIGHT, BET_CHIP_WIDTH, BET_CHIP_AMOUNT_WIDTH } from './block-bank-chips.style'
import { TOGGLE, RANDOM, animateTiming, AnimationConfig } from '../common/common'
import { StaticPoint } from '../../import/use-game-points'

export {
  CHIP_SIZE,
  BET_CHIP_HEIGHT,
  BET_CHIP_WIDTH,
  BET_CHIP_AMOUNT_WIDTH
}

export enum ChipType {
  Default = "image_chip_default",
  Blue = "image_chip_blue",
  Maroon = "image_chip_maroon",
  Pink = "image_chip_pink",
  Purple = "image_chip_purple",
  Yellow = "image_chip_yellow"
}

export enum BlockBankChipVisibilityAnimationType {
  Default = 'default',
  Move = 'move',
}

export interface BlockBankChipVars {
  positionX: SharedValue<number>,
  positionY: SharedValue<number>,
  visibilityProgress: SharedValue<number>,
  visibilityType: SharedValue<BlockBankChipVisibilityAnimationType>,
}

export interface BlockBankChipRef {
  reset: () => void,
  getVariables?: () => BlockBankChipVars,
  getPosition?: () => StaticPoint
  setPosition?:(point: StaticPoint, animationConfig?: AnimationConfig) => Promise<void>
  getVisibility?: () => boolean
  setVisibility?: (value: number | boolean, animationConfig?: AnimationConfig, animationType?: BlockBankChipVisibilityAnimationType) => Promise<void>
  getScale?: () => number
  setScale?: (value: number, animationConfig?: AnimationConfig) => Promise<void>
  getType: () => ChipType,
  setType: (chip: ChipType | typeof RANDOM) => void,
  getAmount: () => number
  setAmount: (amount: number) => void
}

export interface BlockBankChipProps {
  ref?: Ref<BlockBankChipRef>,
  type?: ChipType
  visibility?: boolean
  amount?: number,
  scale?: number,
  position?: StaticPoint
  supportAmount?: boolean,
  style?: StyleProp<AnimateStyle<StyleProp<ViewStyle>>>
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const ALL_CHIPS = Object.values(ChipType)
const SCALE_DURATION = 250
const MOVE_DURATION = 250
const SHOW_DURATION = 250

export const BlockBankChip: React.FunctionComponent<BlockBankChipProps> = forwardRef((props, ref) => {
  const {
    style,
    amount = 0,
    visibility = true,
    scale = 1.00,
    position = { x: 0, y: 0 },
    type = ChipType.Default,
  } = props

  const positionX = useSharedValue(position.x)
  const positionY = useSharedValue(position.y)

  const visibilityProgress = useSharedValue(visibility ? 1 : 0)
  const visibilityType = useSharedValue<BlockBankChipVisibilityAnimationType>(BlockBankChipVisibilityAnimationType.Default)
  const scaleProgress = useSharedValue(scale)
  const amountValue = useSharedValue<number>(amount)

  // const chipImageSource = useSharedValue(images[type].uri)
  const chipImageRef = useRef(null)
  const chipValueRef = useRef<ChipType>(type)

  const scaleValueRef = useRef<number>(scale)
  const positionValueRef = useRef<StaticPoint>({ x: 0, y: 0 })
  const visibilityValueRef = useRef<boolean>(visibility)

  const containerStyle = useAnimatedStyle(() => {
    const translateX = positionX.value
    const translateY = positionY.value
    const scale = scaleProgress.value
    const opacity = visibilityType.value === BlockBankChipVisibilityAnimationType.Default ? visibilityProgress.value : 1

    return {
      opacity,
      transform: [{ translateX }, { translateY }, { scale }],
    }
  })

  const amountStyle = useAnimatedStyle(() => {
    let scale = 1
    let opacity = 1
    let translateX = 0

    if (visibilityType.value === BlockBankChipVisibilityAnimationType.Move) {
      opacity = visibilityProgress.value
      scale = interpolate(visibilityProgress.value, [0, 1], [0.8, 1])
      translateX = (1 - visibilityProgress.value) * BET_CHIP_WIDTH
    }

    return {
      opacity,
      transform: [
        { translateX },
        { scale }
      ]
    }
  })

  const innerStyle = useAnimatedStyle(() => {
    const scale = scaleProgress.value
    const opacity = visibilityProgress.value
    const size = scale * BET_CHIP_AMOUNT_WIDTH

    let rotate = 0
    let translateX = 0

    if (visibilityType.value === BlockBankChipVisibilityAnimationType.Move) {
      rotate = (1 - visibilityProgress.value) * 180
      translateX = translateX + ((1 - visibilityProgress.value) * size)
    }

    return {
      opacity,
      transform: [{ translateX }, { rotate: `${rotate}deg` }, { scale }],
    }
  })

  const amountProps = useAnimatedProps(() => {
    return {
      text: `${Number(amountValue.value).toFixed(2).replace(/\.00$/, "")} `
    } as any
  }, [])

  // const chipImageProps = useAnimatedProps(() => {
  //   return {
  //     source: { isLocal: true, uri: chipImageSource.value }
  //   } as any
  // }, [])

  useImperativeHandle(ref, () => ({
    reset: () => {
      positionX.value = 0
      positionY.value = 0
      scaleProgress.value = 1
      visibilityProgress.value = 0
      visibilityType.value = BlockBankChipVisibilityAnimationType.Default

      amountValue.value = 0
      scaleValueRef.current = 1
      visibilityValueRef.current = false
      positionValueRef.current = { x: 0, y: 0 }
    },

    getVariables: () => ({
      positionX,
      positionY,
      scaleProgress,
      visibilityType,
      visibilityProgress,
    }),

    getAmount: () => amountValue.value,

    setAmount: (amount: number) => {
      if (amountValue.value !== amount) {
        amountValue.value = amount
      }
    },

    getType: () => chipValueRef.current,

    setType: (type: ChipType | typeof RANDOM) => {
      if (type === RANDOM) {
        const allChips = ALL_CHIPS.filter(item => item !== chipValueRef.current)
        type = allChips[Math.round(Math.random() * (allChips.length - 1))]
      }
      if (type !== chipValueRef.current) {
        chipValueRef.current = type
        // chipImageSource.value = images[chipValueRef.current]?.uri
        chipImageRef.current?.setNativeProps({ source: images[chipValueRef.current] })
      }
    },

    getPosition: () => positionValueRef.current,

    setPosition: async (point: StaticPoint, animationConfig?: AnimationConfig): Promise<void> => {

      if (positionValueRef.current.x === point.x && positionValueRef.current.y === point.y) {
        return
      }

      positionValueRef.current = { x: point.x, y: point.y }
      // animationConfig = { duration: MOVE_DURATION }
      await Promise.all([
        animateTiming(positionX, point.x, animationConfig),
        animateTiming(positionY, point.y, animationConfig)
      ])
    },

    getVisibility: () => visibilityValueRef.current,

    setVisibility: async (
      value: number | boolean | typeof TOGGLE,
      animationConfig = true,
      animationType = BlockBankChipVisibilityAnimationType.Default,
    ): Promise<void> => {

      value = (value === TOGGLE) ? !visibilityValueRef.current : value

      if (value === visibilityValueRef.current && visibilityType.value === animationType) {
        return
      }

      const toValue = isNumber(value) ? value : (value ? 1 : 0)
      visibilityType.value = animationType
      visibilityValueRef.current = value
      // animationConfig = { duration: SHOW_DURATION }
      await animateTiming(visibilityProgress, toValue, animationConfig)
    },

    getScale: () => scaleValueRef.current,

    setScale: async (value: number, animationConfig?: AnimationConfig): Promise<void> => {
      if (value === scaleValueRef.current) {
        return
      }

      scaleValueRef.current = value
      //  animationConfig = { duration: SCALE_DURATION }
      await animateTiming(scaleProgress, value, animationConfig)
    },

  }))

  return (
    <Animated.View style={[styles.Container, containerStyle, style]}>
      <AnimatedTextInput animatedProps={amountProps} style={[styles.Amount, amountStyle]} editable={false} underlineColorAndroid={null}/>
      <ReanimatedFastImage /* animatedProps={chipImageProps} */ ref={chipImageRef} style={[styles.Chip, innerStyle]} source={images[type]} resizeMode={'contain'} />
    </Animated.View>
  )
})
