import React, { Ref, forwardRef, useImperativeHandle, useRef } from 'react'
import { Platform, ViewStyle, StyleProp, TextInput, Pressable } from 'react-native'
import Animated, { SharedValue, AnimateStyle, Extrapolate, interpolate, useSharedValue, useAnimatedStyle, useAnimatedProps } from 'react-native-reanimated'
import { Device, images, isNumber } from '@utils'
import { StaticPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { styles, BET_CHIP_HEIGHT, BET_CHIP_WIDTH, BET_CHIP_AMOUNT_WIDTH } from './block-bank-chips.style'
import { TOGGLE, RANDOM, animateTiming, AnimationConfig } from '../common/common'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { useStores } from '@models'

export interface BlockBankWinRef {
  timeline: SharedValue<number>
  position: SharedValue<{ x: number, y: number, reverse: boolean, active: boolean }>
}

export interface BlockBankWinProps {
  ref?: Ref<BlockBankWinRef>,
  bank: StaticPoint,
  collectProgress: SharedValue<number>,
}

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export const BlockBankWin: React.FunctionComponent<BlockBankWinProps> = forwardRef((props, ref) => {
  const { bank, collectProgress } = props

  const chipImageSource = images['image_chip_default']
  const timeline = useSharedValue<number>(0)
  const position = useSharedValue({ x: 0, y: 0, reverse: false, active: false })

  const ContainerStyle = useAnimatedStyle(() => {
    if (!position.value.active) return { opacity: 0 }

    const active = interpolate(timeline.value + collectProgress.value, [0, 1], [0, 1], Extrapolate.CLAMP)
    const rotate = (1 - active) * 60
    const opacity = interpolate(active, [0, 0.05, 0.95, 1], position.value.reverse ? [0, 1, 0, 0] : [0, 1, 0, 0])
    const translateX = interpolate(active, [0, 1], position.value.reverse ? [position.value.x, bank.x] : [bank.x, position.value.x])
    const translateY = interpolate(active, [0, 1], position.value.reverse ? [position.value.y, bank.y] : [bank.y, position.value.y])

    return Device.isIOS ? {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { rotate: `${rotate}deg` },
      ],
    } : {
      opacity,
      translateX,
      translateY,
      // { rotate: `${rotate}deg` },
    }
  })

  useImperativeHandle(ref, () => ({ timeline, position }))

  return (
    <ReanimatedFastImage style={[styles.Container, styles.Chip, ContainerStyle]} source={chipImageSource} resizeMode={'contain'} />
  )
})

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
  bumpChip?: (animationConfig?: AnimationConfig) => Promise<void>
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
  onPressHandler?: () => void
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const ALL_CHIPS = Object.values(ChipType)

export const BlockBankChip: React.FunctionComponent<BlockBankChipProps> = forwardRef((props, ref) => {
  const {
    style,
    amount = 0,
    visibility = true,
    scale = 1.00,
    position = { x: 0, y: 0 },
    type = ChipType.Default,
    onPressHandler,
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
    const offset = visibilityType.value === BlockBankChipVisibilityAnimationType.Default ? 0 : (1 - visibilityProgress.value) * (BET_CHIP_AMOUNT_WIDTH / 2)

    return Device.isIOS ? {
      opacity,
      transform: [
        { translateX: translateX + offset },
        { translateY },
        { scale }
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
    let scale = 1
    let opacity = 1
    let translateX = 0

    if (visibilityType.value === BlockBankChipVisibilityAnimationType.Move) {
      opacity = visibilityProgress.value
      scale = interpolate(visibilityProgress.value, [0, 1], [0.8, 1])
      translateX = (1 - visibilityProgress.value) * (-1 * BET_CHIP_WIDTH)
    }

    return Device.isIOS ? {
      opacity,
      transform: [
        { translateX },
        { scale }
      ]
    } : {
      opacity,
      translateX,
      scaleX: scale,
      scaleY: scale,
    }
  })

  const innerStyle = useAnimatedStyle(() => {
    const scale = scaleProgress.value

    let rotate = 0

    if (visibilityType.value === BlockBankChipVisibilityAnimationType.Move) {
      rotate = (1 - visibilityProgress.value) * 180
    }

    return Device.isIOS ? {
      transform: [{ scale }, { rotate: `${rotate}deg` }],
    } : {
      scaleX: scale,
      scaleY: scale,
      // { rotate: `${rotate}deg` }
    }
  })

  const amountProps = useAnimatedProps(() => {
    return {
      text: `${amountValue.value} `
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

    bumpChip: async (animationConfig?: AnimationConfig): Promise<void> => {
      await animateTiming(scaleProgress, 1.2, animationConfig)
      await animateTiming(scaleProgress, 1, animationConfig)
    },

  }))

  return (
    <AnimatedPress style={[styles.Container, containerStyle, style]} onPress={onPressHandler}>
      <AnimatedTextInput pointerEvents={'none'} animatedProps={amountProps} style={[styles.Amount, amountStyle]} editable={false} underlineColorAndroid={null}/>
      <ReanimatedFastImage pointerEvents={'none'} /* animatedProps={chipImageProps} */ ref={chipImageRef} style={[styles.Chip, innerStyle]} source={images[type]} resizeMode={'contain'} />
    </AnimatedPress>
  )
})

interface Seat {
  seatId: number
  amount: number | string
}

export interface BlockBankChipsRef {
  winChips: (animate: boolean, seats: Seat[], play: FunctionType, isRITWinner?: boolean) => Promise<void>
  collectChips: (animate: boolean, seats: { seatId: number}[]) => Promise<void>
  updatePotsAmounts: (
    animate: boolean,
    amounts: { potsRit: Array<number | string>; pots: Array<number | string> },
    normalize: (value: string | number) => string
  ) => Promise<void>
  updateTotalPotAmount: (animate: boolean, totalPotAmount: number, hidePot?: boolean) => Promise<void>
  reset: (animate: boolean) => Promise<void>
  isWait: () => Promise<void>
}

export interface BlockBankChipsProps {
  ref?: Ref<BlockBankChipsRef>
  duration: DURATION_TYPE
  points: PlayerPoints,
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
const COLUMN_GRID = [
  [0],
  [-COLUMN_WIDTH / 2, COLUMN_WIDTH / 2],
  [-COLUMN_WIDTH, 0, COLUMN_WIDTH],
]

export const BlockBankChips: React.FunctionComponent<BlockBankChipsProps> = forwardRef((props, ref) => {
  const {
    points,
    duration: DURATION,
  } = props

  const store = useStores()
  const totalPotAmount = useSharedValue<number>(0)
  const totalPotOpacity = useSharedValue<number>(0)
  const collectProgress = useSharedValue<number>(0)

  const { current: winChips } = useRef<BlockBankWinRef[]>([])
  const { current: potChips } = useRef<BlockBankChipsInternalChips[]>([])

  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])

  const setTotalPotAmount = async (amount, hidePot = false, animate = true) => {
    const noAmount = amount === '0' || amount === '0BB'
    const opacity = (hidePot || noAmount) ? 0 : 1

    if (totalPotAmount.value !== amount && opacity === 1) {
      totalPotAmount.value = amount
    }

    if (totalPotOpacity.value !== opacity) {
      await animateTiming(totalPotOpacity, opacity, animate && { duration: 150 })
    }

  }

  const totalPotStyle = useAnimatedStyle(() => {
    return {
      opacity: totalPotOpacity.value,
    }
  }, [])

  const totalPotProps = useAnimatedProps(() => {
    return {
      text: `Pot: ${totalPotAmount.value}`
    } as any
  }, [])

  const getPotInfo = (index: number) => {
    const section = Math.floor(index / POT_SECTION)
    const sectionIndex = index - section * POT_SECTION
    const row = Math.floor(sectionIndex / POT_ROW)
    const column = sectionIndex - row * POT_ROW

    return { section, sectionIndex, row, column }
  }

  const getAmountFromBB = (amount) => {
    const table = store.PokerTables.activeTable
    const gameState = table?.c?.gameState || {}
    return amount * gameState.gameBigBlind
  }

  const sum = (amounts) => amounts.reduce((total, amount, index) => {

    if (!amount) return total

    const { column, section } = getPotInfo(index)

    if (!total[section]) total[section] = []

    if (total[section][column] === undefined) total[section][column] = 0

    if (!isNumber(amount))
      total[section][column] += Number(getAmountFromBB(amount?.split('BB')[0]))
    else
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
        return ChipType.Pink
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

  useImperativeHandle(ref, () => ({
    isWait: async () => {
      if (isLock.current) {
        return new Promise((resolve) => {
          queueRef.current.push(resolve)
        })
      }
    },

    winChips: async (animate = true, chips = [], play) => {

      const mergeDuration = DURATION.BANK_CHIPS_WIN_MERGE
      const distributeDuration = DURATION.BANK_CHIPS_WIN_DISTRIBUTE

      await Promise.all(
        potChips.map(async (chip) => {
          if (!chip.getVisibility()) return null
          const position = {
            x: points.bank.x,
            y: points.bank.y,
          }

          await Promise.all([
            chip.setVisibility(1, false),
            chip.setPosition(position, animate && { duration: mergeDuration }),
            chip.setVisibility(false, animate && { duration: mergeDuration }, BlockBankChipVisibilityAnimationType.Move),
          ])

          chip.reset()
        }, [])
      )

      await Promise.all(chips.map(async ({ seatId }) => {
        const chip = winChips[Number(seatId)]
        const point = points.seats[Number(seatId)]
        const coords = getPointCoordinates(
          point.params.value,
          point.points.seatShiftActual,
          point.points.seatShiftTarget,
          point.points.seatShiftTimeline,
          point.points.spreadingTimeline,
        )
        chip.position.value = { x: coords.translateX, y: coords.translateY, reverse: false, active: true }
        play('chipDistribution')
        await animateTiming(chip.timeline, 1, animate && { duration: distributeDuration })
        chip.timeline.value = 0
      }))

    },

    updatePotsAmounts: async (animate = true, potsInfo, normalize) => {
      const { pots = [], potsRit = [] } = potsInfo || {}

      const amounts = []

      for (let i = 0; i < 7; i++) amounts.push(pots[i])
      if (potsRit.length) { for (let i = 0; i < 7; i++) amounts.push(potsRit[i]) }
      const total = sum(amounts)

      await Promise.all(potChips.map(async (chip, chipId) => {
        const isRowFirst = chip.row === 0
        let amount = isRowFirst ? total[chip.section]?.[chip.column] : amounts[chipId]

        if (!amount) {
          if (!chip.getVisibility()) return null

          // Removed

          const animationConfig = animate && { duration: DURATION.BANK_CHIPS_COLLECTION }
          const position = {
            x: points.bank.x - (BET_CHIP_AMOUNT_WIDTH / 2),
            y: points.bank.y,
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

        const chipOffsetX = COLUMN_GRID[chipLength < 3 ? (chipLength - 1) : 2][chip.column]
        const chipRitOffsetY = (BET_CHIP_HEIGHT + MARGIN_VERTICAL) - (chip.section * (BET_CHIP_HEIGHT + MARGIN_VERTICAL))
        const chipNotOffsetY = chip.section === 0 && pots.length >= 3 && interpolate(chipOffsetX, [-COLUMN_WIDTH, 0, COLUMN_WIDTH], [MARGIN_EDGE_VERTICAL, 0, MARGIN_EDGE_VERTICAL])
        const position = {
          x: points.bank.x + chipOffsetX,
          y: points.bank.y + chipRitOffsetY + chipNotOffsetY
        }

        if (!chip.getAmount()) {

          // Create

          const animationConfig = animate && { duration: DURATION.BANK_CHIPS_SHOW }

          await Promise.all([
            chip.setScale(0, false),
            chip.setPosition(points.bank, false),
          ])

          chip.setType(type)
          chip.setAmount(amount)

          const visibility = async () => {
            if (isRowFirst) {
              return chip.setVisibility(true, animationConfig)
            }
            await chip.setVisibility(true, animate && { duration: DURATION.BANK_CHIPS_SHOW / 2 })
            await chip.setVisibility(false, animate && { duration: DURATION.BANK_CHIPS_SHOW / 2 })
          }

          await Promise.all([
            chip.setPosition(position, animationConfig),
            visibility(),
          ])

          await chip.bumpChip(animationConfig)

          return
        }

        if (isRowFirst) {
          // Update
          const animationConfig = animate && { duration: DURATION.BANK_CHIPS_UPDATE }

          chip.setType(type)
          chip.setAmount(amount)

          await Promise.all([
            amount !== chip.getAmount() && chip.bumpChip(animationConfig),
            chip.setPosition(position, animationConfig)
          ])

        }
      }))
    },

    updateTotalPotAmount: async (animate, amount, hidePot) => {
      if (!amount) return null
      await setTotalPotAmount(amount, hidePot, animate)
    },

    collectChips: async (animate = true, chips = []) => {
      isLock.current = true

      const duration = DURATION.USER_CHIPS_COLLECTION / 2

      chips.forEach(({ seatId }) => {
        const chip = winChips[Number(seatId)]
        const point = points.chips[Number(seatId)]

        const coords = getPointCoordinates(
          point.params.value,
          point.points.seatShiftActual,
          point.points.seatShiftTarget,
          point.points.seatShiftTimeline,
          point.points.spreadingTimeline,
        )

        chip.position.value = { x: coords.translateX, y: coords.translateY, reverse: true, active: true }
      })

      await animateTiming(collectProgress, 1, animate && { delay: duration * 0.5, duration })
      collectProgress.value = 0
      winChips.forEach(chip => {
        chip.timeline.value = 0
        chip.position.value = { x: 0, y: 0, reverse: false, active: false }
      })

      isLock.current = false

      queueRef.current.forEach(resolve => resolve(true))

      queueRef.current = []
    },

    reset: async (animate = true) => {
      await animateTiming(totalPotOpacity, 0, animate && { duration: DURATION.RESET })
      isLock.current = false
      queueRef.current = []
      potChips.forEach(chip => chip.reset())
      winChips.forEach(chip => {
        chip.timeline.value = 0
        chip.position.value = { x: 0, y: 0, reverse: false, active: false }
      })
    },
  }))

  const components = points.chips.map((point, index) => {
    const key = `block-win-chip-${index}`
    return (
      <BlockBankWin
        key={key}
        bank={points.bank}
        collectProgress={collectProgress}
        ref={(ref) => { winChips[index] = ref }}
      />
    )
  }).concat(
    Array(14).fill(0).map((_, index) => {
      const key = `block-bet-pot-${index}`
      const type = getChipType(index)
      const { section, sectionIndex, row, column } = getPotInfo(index)
      const zIndex = POT_ROW - Math.floor(index % 7 / POT_ROW)
      return (
        <BlockBankChip
          key={key}
          type={type}
          style={{ zIndex }}
          visibility={false}
          ref={(ref) => { potChips[index] = Object.assign({}, ref, { zIndex, section, sectionIndex, row, column }) }}
          onPressHandler={store.PokerTables.formatBalance}
        />
      )
    })
  ).concat([
    <AnimatedTextInput
      animatedProps={totalPotProps}
      key={'total-pot-amount'}
      style={[styles.TotalPot, totalPotStyle]}
      editable={false}
      underlineColorAndroid={null}
    />
  ])

  return (<>{components}</>)
})
