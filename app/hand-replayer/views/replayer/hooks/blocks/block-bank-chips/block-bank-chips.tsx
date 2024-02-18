import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { Pressable, StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { AnimatedStyle, Extrapolation, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomReanimatedTextInput, ReanimatedCustomImage } from '@components'
import { animateTiming, AnimationConfig, Device, images, isNumber, RANDOM, TOGGLE } from '@utils'

import { StaticPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { BET_CHIP_AMOUNT_WIDTH, BET_CHIP_HEIGHT, BET_CHIP_WIDTH, styles } from './block-bank-chips.style'

export interface BlockBankWinRef {
  timeline: SharedValue<number>
  position: SharedValue<{ x: number; y: number; reverse: boolean; active: boolean }>
}

export interface BlockBankWinProps {
  ref?: Ref<BlockBankWinRef>
  bank: StaticPoint
  collectProgress: SharedValue<number>
}

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export const BlockBankWin: React.FunctionComponent<BlockBankWinProps> = forwardRef((props, ref) => {
  const { bank, collectProgress } = props

  const chipImageSource = images['image_chip_default']
  const timeline = useSharedValue<number>(0)
  const position = useSharedValue({ x: 0, y: 0, reverse: false, active: false }, true)

  const ContainerStyle = useAnimatedStyle(() => {
    if (!position.value.active) return { opacity: 0 }

    const active = interpolate(timeline.value + collectProgress.value, [0, 1], [0, 1], Extrapolation.CLAMP)
    const opacity = interpolate(active, [0, 0.05, 0.95, 1], position.value.reverse ? [0, 1, 0, 0] : [0, 1, 0, 0])
    const translateX = interpolate(active, [0, 1], position.value.reverse ? [position.value.x, bank.x] : [bank.x, position.value.x])
    const translateY = interpolate(active, [0, 1], position.value.reverse ? [position.value.y, bank.y] : [bank.y, position.value.y])

    return {
      opacity,
      transform: [{ translateX }, { translateY }],
    }
  }, [position, timeline, collectProgress])

  useImperativeHandle(ref, () => ({ timeline, position }))

  return <ReanimatedCustomImage style={[styles.Container, styles.Chip, ContainerStyle]} source={chipImageSource} contentFit={'contain'} />
})

export enum ChipType {
  Default = 'image_chip_default',
  Blue = 'image_chip_blue',
  Maroon = 'image_chip_maroon',
  Green = 'image_chip_green',
  Purple = 'image_chip_purple',
  Yellow = 'image_chip_yellow',
}

export enum BlockBankChipVisibilityAnimationType {
  Default = 'default',
  Move = 'move',
}

export interface BlockBankChipVars {
  positionX: SharedValue<number>
  positionY: SharedValue<number>
  visibilityProgress: SharedValue<number>
  visibilityType: SharedValue<BlockBankChipVisibilityAnimationType>
}

export interface BlockBankChipRef {
  reset: () => void
  getVariables?: () => BlockBankChipVars
  getPosition?: () => StaticPoint
  setPosition?: (point: StaticPoint, animationConfig?: AnimationConfig) => Promise<void>
  getVisibility?: () => boolean
  setVisibility?: (
    value: number | boolean,
    animationConfig?: AnimationConfig,
    animationType?: BlockBankChipVisibilityAnimationType,
  ) => Promise<void>
  getScale?: () => number
  setScale?: (value: number, animationConfig?: AnimationConfig) => Promise<void>
  bumpChip?: (animationConfig?: AnimationConfig) => Promise<void>
  getType: () => ChipType
  setType: (chip: ChipType | typeof RANDOM) => void
  getAmount: () => number | null
  setAmount: (amount: number) => void
}

export interface BlockBankChipProps {
  ref?: Ref<BlockBankChipRef>
  type?: ChipType
  visibility?: boolean
  amount?: number
  scale?: number
  position?: StaticPoint
  supportAmount?: boolean
  style?: StyleProp<AnimatedStyle<StyleProp<ViewStyle>>>
  onPressHandler?: () => void
}

const ALL_CHIPS = Object.values(ChipType)

export const BlockBankChip: React.FunctionComponent<BlockBankChipProps> = forwardRef((props, ref) => {
  const {
    style,
    visibility = true,
    scale = 1.0,
    position = { x: 0, y: 0 },
    type = ChipType.Default,
    onPressHandler,
  } = props

  const positionX = useSharedValue(position.x, true)
  const positionY = useSharedValue(position.y, true)

  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)
  const visibilityType = useSharedValue<BlockBankChipVisibilityAnimationType>(BlockBankChipVisibilityAnimationType.Default)
  const visibilityTypeRef = useRef<BlockBankChipVisibilityAnimationType>(BlockBankChipVisibilityAnimationType.Default)
  const scaleProgress = useSharedValue(scale, true)
  const amountRef = useRef<any>(null)
  const amountValueRef = useRef<number | null>(null)

  const [chipImageSource, setChipImageSource] = useState(images[type])
  const chipValueRef = useRef<ChipType>(type)

  const scaleValueRef = useRef<number>(scale)
  const positionValueRef = useRef<StaticPoint>({ x: 0, y: 0 })
  const visibilityValueRef = useRef<boolean>(visibility)

  const containerStyle = useAnimatedStyle(() => {
    const translateX = positionX.value
    const translateY = positionY.value
    const scale = scaleProgress.value
    const opacity = visibilityType.value === BlockBankChipVisibilityAnimationType.Default ? visibilityProgress.value : 1
    const offset =
      visibilityType.value === BlockBankChipVisibilityAnimationType.Default
        ? 0
        : (1 - visibilityProgress.value) * (BET_CHIP_AMOUNT_WIDTH / 2)

    return {
      opacity,
      transform: [{ translateX: translateX + offset }, { translateY }, { scale }],
    }
  }, [positionX, positionY, scaleProgress, visibilityType, visibilityProgress])

  const amountStyle = useAnimatedStyle(() => {
    let scale = 1
    let opacity = 1
    let translateX = 0

    if (visibilityType.value === BlockBankChipVisibilityAnimationType.Move) {
      opacity = visibilityProgress.value
      scale = interpolate(visibilityProgress.value, [0, 1], [0.8, 1])
      translateX = (1 - visibilityProgress.value) * (-1 * BET_CHIP_WIDTH)
    }

    return {
      opacity,
      transform: [{ translateX }, { scale }],
    }
  }, [visibilityProgress, visibilityType])

  const innerStyle = useAnimatedStyle(() => {
    const scale = scaleProgress.value

    let rotate = 0

    if (visibilityType.value === BlockBankChipVisibilityAnimationType.Move) {
      rotate = (1 - visibilityProgress.value) * 180
    }

    return {
      transform: [{ scale }],
    }
  }, [scaleProgress, visibilityType, visibilityProgress])

  useImperativeHandle(ref, () => ({
    reset: () => {
      positionX.value = 0
      positionY.value = 0
      scaleProgress.value = 1
      visibilityProgress.value = 0
      visibilityType.value = BlockBankChipVisibilityAnimationType.Default
      visibilityTypeRef.current = BlockBankChipVisibilityAnimationType.Default
      amountRef?.current?.setNativeProps({ text: `${0}` })
      amountValueRef.current = 0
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

    getAmount: () => amountValueRef.current,

    setAmount: (amount: number) => {
      if (amountValueRef.current !== amount) {
        amountValueRef.current = amount
        amountRef?.current?.setNativeProps({ text: `${amount}` })
      }
    },

    getType: () => chipValueRef.current,

    setType: (type: ChipType | typeof RANDOM) => {
      if (type === RANDOM) {
        const allChips = ALL_CHIPS.filter((item) => item !== chipValueRef.current)
        type = allChips[Math.round(Math.random() * (allChips.length - 1))]
      }
      if (type !== chipValueRef.current) {
        chipValueRef.current = type
        setChipImageSource(images[chipValueRef.current])
      }
    },

    getPosition: () => positionValueRef.current,

    setPosition: async (point: StaticPoint, animationConfig?: AnimationConfig): Promise<void> => {
      if (positionValueRef.current.x === point.x && positionValueRef.current.y === point.y) {
        return
      }

      positionValueRef.current = { x: point.x, y: point.y }

      await Promise.all([animateTiming(positionX, point.x, animationConfig), animateTiming(positionY, point.y, animationConfig)])
    },

    getVisibility: () => visibilityValueRef.current,

    setVisibility: async (
      value: number | boolean | typeof TOGGLE,
      animationConfig = true,
      animationType = BlockBankChipVisibilityAnimationType.Default,
    ): Promise<void> => {
      value = value === TOGGLE ? !visibilityValueRef.current : value

      if (value === visibilityValueRef.current && visibilityTypeRef.current === animationType) {
        return
      }

      const toValue = isNumber(value) ? value : value ? 1 : 0
      visibilityType.value = animationType
      visibilityTypeRef.current = animationType
      visibilityValueRef.current = Boolean(value)

      await animateTiming(visibilityProgress, toValue, animationConfig)
    },

    getScale: () => scaleValueRef.current,

    setScale: async (value: number, animationConfig?: AnimationConfig): Promise<void> => {
      if (value === scaleValueRef.current) {
        return
      }

      scaleValueRef.current = value

      await animateTiming(scaleProgress, value, animationConfig)
    },

    bumpChip: async (animationConfig?: AnimationConfig): Promise<void> => {
      await animateTiming(scaleProgress, 1.2, animationConfig)
      await animateTiming(scaleProgress, 1, animationConfig)
    },
  }))

  return (
    <AnimatedPress style={[styles.Container, containerStyle, style]} onPress={onPressHandler}>
      <CustomReanimatedTextInput pointerEvents={'none'} ref={amountRef} style={[styles.Amount, amountStyle]} editable={false} />
      <ReanimatedCustomImage style={[styles.Chip, innerStyle]} source={chipImageSource} contentFit={'contain'} />
    </AnimatedPress>
  )
})

interface Seat {
  seatId: number
  amount: number | string
}

export interface BlockBankChipsRef {
  winChips: (animate: boolean, seats: Seat[]) => Promise<void>
  collectChips: (animate: boolean, seats: { seatId: number }[]) => Promise<void>
  updatePotsAmounts: (
    animate: boolean,
    amounts: { potsRit: Array<number | string>; pots: Array<number | string> },
    normalize: (value: string | number) => string,
  ) => Promise<void>
  updateTotalPotAmount: (animate: boolean, totalPotAmount: number, hidePot?: boolean) => Promise<void>
  updateSplashPotAmount: (splashPotAmount: number) => Promise<void>
  reset: (animate: boolean) => Promise<void>
  resetSplashPotAmount: () => Promise<void>
}

export interface BlockBankChipsProps {
  ref?: Ref<BlockBankChipsRef>
  duration: DURATION_TYPE
  bank: any
  chips: any
  seats: any
}

interface BlockBankChipsInternalChips extends BlockBankChipRef {
  row: number
  section: number
  column: any
  zIndex: number
}

const POT_SECTION = 7
const POT_ROW = 3
const MARGIN_VERTICAL = 4 * Device.tableScale
const MARGIN_HORIZONTAL = 5 * Device.tableScale
const MARGIN_EDGE_VERTICAL = 15 * Device.tableScale
const COLUMN_WIDTH = BET_CHIP_WIDTH + MARGIN_HORIZONTAL
const COLUMN_GRID = [[0], [-COLUMN_WIDTH / 2, COLUMN_WIDTH / 2], [-COLUMN_WIDTH, 0, COLUMN_WIDTH]]

export const BlockBankChips: React.FunctionComponent<BlockBankChipsProps> = forwardRef((props, ref) => {
  const { bank, chips, seats, duration: DURATION } = props

  const totalPotAmount = useRef<number | null>(0)
  const splashPotAmount = useRef<number | null>(0)
  const totalPotRef = useRef<any>(null)
  const splashPotRef = useRef<any>(null)
  const collectProgress = useSharedValue<number>(0)
  const [isSplashAmount, setIsSplashAmount] = useState(false)

  const { current: winChips } = useRef<BlockBankWinRef[]>([])
  const { current: potChips } = useRef<BlockBankChipsInternalChips[]>([])

  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])

  const isWait = () => (isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve())

  const setTotalPotAmount = async (amount, hidePot = false) => {
    const noAmount = amount === '0' || amount === '0BB'
    const opacity = hidePot || noAmount ? 0 : 1

    if (totalPotAmount.current !== amount && opacity === 1) {
      totalPotAmount.current = amount
      totalPotRef?.current?.setNativeProps({ text: `Pot: ${amount}` })
    }
  }

  const setSplashPotAmount = async(splashAmount) => {
    if(splashPotAmount.current !== splashAmount) {
      setIsSplashAmount(true)
      splashPotAmount.current = splashAmount
      splashPotRef?.current.setNativeProps({ text: `Splash: ${splashAmount}`})
    }
  }

  const getPotInfo = (index: number) => {
    const section = Math.floor(index / POT_SECTION)
    const sectionIndex = index - section * POT_SECTION
    const row = Math.floor(sectionIndex / POT_ROW)
    const column = sectionIndex - row * POT_ROW

    return { section, sectionIndex, row, column }
  }

  const sum = (amounts) =>
    amounts.reduce((total, amount, index) => {
      if (!amount) return total

      const { column, section } = getPotInfo(index)

      if (!total[section]) total[section] = []

      if (total[section][column] === undefined) total[section][column] = 0

      total[section][column] += Number(amount)

      return total
    }, [])

  const getChipType = (index: number) => {
    switch (index % 7) {
      case 0:
        return ChipType.Yellow
      case 1:
        return ChipType.Default
      case 2:
        return ChipType.Purple
      case 3:
        return ChipType.Green
      case 4:
        return ChipType.Maroon
      case 5:
        return ChipType.Blue
      case 6:
        return ChipType.Default
      default:
        return ChipType.Default
    }
  }

  useImperativeHandle(ref, (): any => ({
    winChips: async (animate = true, chips = []) => {
      await isWait()
      const mergeDuration = DURATION.BANK_CHIPS_WIN_MERGE
      const distributeDuration = DURATION.BANK_CHIPS_WIN_DISTRIBUTE

      await Promise.all(
        potChips.map(async (chip: any) => {
          if (!chip.getVisibility()) return null
          const position = {
            x: bank.x,
            y: bank.y,
          }

          await Promise.all([
            chip.setVisibility(1, false),
            chip.setPosition(position, animate && { duration: mergeDuration }),
            chip.setVisibility(false, animate && { duration: mergeDuration }, BlockBankChipVisibilityAnimationType.Move),
          ])

          chip.reset()
        }, []),
      )

      await Promise.all(
        chips.map(async ({ seatId }) => {
          const chip = winChips[Number(seatId)]
          const point = seats[Number(seatId)]

          // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
          // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
          const params = point.params
          const seatShiftTimeline = point.seatShiftTimeline
          const spreadingTimeline = point.spreadingTimeline

          const coords = getPointCoordinates(params.value, seatShiftTimeline, spreadingTimeline)
          chip.position.value = {
            x: coords.translateX,
            y: coords.translateY,
            reverse: false,
            active: true,
          }
          await animateTiming(chip.timeline, 1, animate && { duration: distributeDuration })
          chip.timeline.value = 0
        }),
      )
    },

    updatePotsAmounts: async (animate = true, potsInfo, normalize) => {
      await isWait()

      const { pots = [], potsRit = [] } = potsInfo || {}

      const amounts: any = []

      for (let i = 0; i < 7; i++) amounts.push(pots[i])
      if (potsRit.length) {
        for (let i = 0; i < 7; i++) amounts.push(potsRit[i])
      }
      const total = sum(amounts)

      await Promise.all(
        potChips.map(async (chip: any, chipId) => {
          const isRowFirst = chip.row === 0
          let amount = isRowFirst ? total[chip.section]?.[chip.column] : amounts[chipId]

          if (!amount) {
            if (!chip.getVisibility()) return null

            const animationConfig = animate && { duration: DURATION.BANK_CHIPS_COLLECTION }
            const position = {
              x: bank.x - BET_CHIP_AMOUNT_WIDTH / 2,
              y: bank.y,
            }

            await Promise.all([
              chip.setVisibility(1, false),
              chip.setPosition(position, animationConfig),
              chip.setVisibility(false, animationConfig, BlockBankChipVisibilityAnimationType.Move),
            ])

            chip.reset()

            return
          }

          const chipLength = chip.section ? potsRit.length : pots.length
          const type = getChipType(chipLength < 2 ? 1 : chipId)

          amount = normalize(amount)

          const chipOffsetX = COLUMN_GRID[chipLength < 3 ? chipLength - 1 : 2][chip.column]
          const chipRitOffsetY = BET_CHIP_HEIGHT + MARGIN_VERTICAL - chip.section * (BET_CHIP_HEIGHT + MARGIN_VERTICAL)
          const chipNotOffsetY: any =
            chip.section === 0 &&
            pots.length >= 3 &&
            interpolate(chipOffsetX, [-COLUMN_WIDTH, 0, COLUMN_WIDTH], [MARGIN_EDGE_VERTICAL, 0, MARGIN_EDGE_VERTICAL])
          const position = {
            x: bank.x + chipOffsetX,
            y: bank.y + chipRitOffsetY + chipNotOffsetY,
          }

          if (!chip.getAmount()) {
            // Create

            const animationConfig = animate && { duration: DURATION.BANK_CHIPS_SHOW }

            await Promise.all([chip.setScale(0, false), chip.setPosition(bank, false)])

            chip.setType(type)
            chip.setAmount(amount)

            const visibility = async () => {
              if (isRowFirst) {
                return chip.setVisibility(true, animationConfig)
              }
              await chip.setVisibility(true, animate && { duration: DURATION.BANK_CHIPS_SHOW / 2 })
              await chip.setVisibility(false, animate && { duration: DURATION.BANK_CHIPS_SHOW / 2 })
            }

            await Promise.all([chip.setPosition(position, animationConfig), visibility()])

            await chip.bumpChip(animationConfig)

            return
          }

          if (isRowFirst) {
            // Update
            const animationConfig = animate && { duration: DURATION.BANK_CHIPS_UPDATE }
            const oldChipAmount = chip.getAmount()

            chip.setType(type)
            chip.setAmount(amount)

            await Promise.all([amount !== oldChipAmount && chip.bumpChip(animationConfig), chip.setPosition(position, animationConfig)])
          }
        }),
      )
    },

    updateTotalPotAmount: async (animate, amount, hidePot) => {
      if (!amount) return null
      await setTotalPotAmount(amount, hidePot)
    },

    updateSplashPotAmount: async (splashAmount) => {
      if(!splashAmount) return null
      await setSplashPotAmount(splashAmount)
    },

    resetSplashPotAmount: async () => {
      setIsSplashAmount(false)
      splashPotAmount.current = null
      await splashPotRef?.current?.setNativeProps({text: ''})
    },

    collectChips: async (animate = true, chips: any = []) => {
      isLock.current = true

      const duration = DURATION.USER_CHIPS_COLLECTION / 2

      chips.forEach(({ seatId }) => {
        const chip = winChips[Number(seatId)]
        const point = props.chips[Number(seatId)]

        // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
        // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
        const params = point.params
        const seatShiftTimeline = point.seatShiftTimeline
        const spreadingTimeline = point.spreadingTimeline

        const coords = getPointCoordinates(params.value, seatShiftTimeline, spreadingTimeline)

        chip.position.value = {
          x: coords.translateX,
          y: coords.translateY,
          reverse: true,
          active: true,
        }
      })

      await animateTiming(collectProgress, 1, animate && { delay: duration * 0.5, duration })
      collectProgress.value = 0
      winChips.forEach((chip) => {
        if (chip) {
          chip.timeline.value = 0
          chip.position.value = { x: 0, y: 0, reverse: false, active: false }
        }
      })

      isLock.current = false

      queueRef.current.forEach((resolve) => resolve(true))

      queueRef.current = []
    },

    reset: () => {
      isLock.current = true
      totalPotAmount.current = null
      splashPotAmount.current = null
      isLock.current = false
      queueRef.current.forEach((resolve) => resolve(true))
      queueRef.current = []
      totalPotRef?.current?.setNativeProps({ text: '' })
      splashPotRef?.current?.setNativeProps({ text: '' })
      potChips.forEach((chip) => chip.reset())
      winChips.forEach((chip) => {
        if (chip) {
          chip.timeline.value = 0
          chip.position.value = { x: 0, y: 0, reverse: false, active: false }
        }
      })
    },
  }))

  const components = chips
    .map((point, index) => {
      const key = `block-win-chip-${index}`
      return (
        <BlockBankWin
          key={key}
          bank={bank}
          collectProgress={collectProgress}
          ref={(ref: any) => {
            winChips[index] = ref
          }}
        />
      )
    })
    .concat(
      Array(14)
        .fill(0)
        .map((_, index) => {
          const key = `block-bet-pot-${index}`
          const type = getChipType(index)
          const { section, sectionIndex, row, column } = getPotInfo(index)
          const zIndex = POT_ROW - Math.floor((index % 7) / POT_ROW)
          return (
            <BlockBankChip
              key={key}
              type={type}
              style={{ zIndex }}
              visibility={false}
              ref={(ref) => {
                potChips[index] = Object.assign({}, ref, {
                  zIndex,
                  section,
                  sectionIndex,
                  row,
                  column,
                })
              }}
            />
          )
        }),
    )
    .concat([<TextInput ref={totalPotRef} key={'total-pot-amount'} style={[styles.TotalPot, isSplashAmount && styles.PotWithSplash]} editable={false} />])
    .concat([<TextInput ref={splashPotRef} key={'splash-pot-amount'} style={styles.SplashPot} editable={false} />])

  return <>{components}</>
})
