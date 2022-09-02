import React, { Ref, forwardRef, useImperativeHandle, useRef } from 'react'
import { TextInput } from 'react-native'
import Animated, { Extrapolate, interpolate, useSharedValue, useAnimatedStyle, useAnimatedProps } from 'react-native-reanimated'
import { Device } from '@utils'
import { PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { styles } from './block-bank-chips.style'
import { animateTiming } from '../common/common'
import { getPointCoordinates } from '../../import/use-game-points-native'

import {
  ChipType,
  BlockBankChip, BlockBankChipRef,
  BlockBankChipVisibilityAnimationType,
  BET_CHIP_HEIGHT, BET_CHIP_AMOUNT_WIDTH, BET_CHIP_WIDTH
} from './block-bank-chip'

import {
  BlockBankWin, BlockBankWinRef
} from './block-bank-win'

interface Seat {
  seatId: number
  amount: number | string
}

export interface BlockBankChipsRef {
  winChips: (animation: boolean, seats: Seat[], isRITWinner?: boolean) => Promise<void>
  collectChips: (animation: boolean, seats: { seatId: number}[]) => Promise<void>
  updatePotsAmounts: (animation: boolean, amounts: { potsRit: Array<number | string>; pots: Array<number | string> }) => Promise<void>
  updateTotalPotAmount: (animation: boolean, totalPotAmount: number, hidePot?: boolean) => void
  reset: (animation: boolean) => Promise<void>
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

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockBankChips: React.FunctionComponent<BlockBankChipsProps> = forwardRef((props, ref) => {
  const {
    points,
    duration: DURATION,
  } = props

  const totalPotAmount = useSharedValue<number>(0)
  const totalPotOpacity = useSharedValue<number>(0)
  const totalPotBump = useSharedValue<number>(0)
  const collectProgress = useSharedValue<number>(0)

  const { current: winChips } = useRef<BlockBankWinRef[]>([])
  const { current: potChips } = useRef<BlockBankChipsInternalChips[]>([])

  const setTotalPotAmount = async (amount, hidePot = false, animation = true) => {
    const noAmount = amount === '0' || amount === '0BB'
    const opacity = (hidePot || noAmount) ? 0 : 1

    if (totalPotAmount.value !== amount && totalPotOpacity.value === 1 && opacity === 1) {
      totalPotBump.value = 0
      await animateTiming(totalPotBump, 1, animation && { duration: 150 })
    }

    if (totalPotAmount.value !== amount && opacity === 1) {
      totalPotAmount.value = amount
    }

    if (totalPotOpacity.value !== opacity) {
      await animateTiming(totalPotOpacity, opacity, animation && { duration: 150 })
    }

  }

  const totalPotStyle = useAnimatedStyle(() => {
    const scale = interpolate(totalPotBump.value, [0, 0.5, 1], [1, 1.2, 1])
    return {
      opacity: totalPotOpacity.value,
      transform: [
        { scale }
      ]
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

  const sum = (amounts) => amounts.reduce((total, amount, index) => {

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
    winChips: async (animation = true, chips = []) => {
      const duration = DURATION.BANK_CHIPS_WIN / 2

      await Promise.all(
        potChips.map(async (chip) => {
          if (!chip.getVisibility()) return null
          const position = {
            x: points.bank.x - (BET_CHIP_AMOUNT_WIDTH / 2),
            y: points.bank.y,
          }

          await Promise.all([
            chip.setVisibility(1, false),
            chip.setPosition(position, animation && { duration }),
            chip.setVisibility(false, animation && { duration }, BlockBankChipVisibilityAnimationType.Move),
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
        await animateTiming(chip.timeline, 1, animation && { duration })
        chip.timeline.value = 0
      }))
    },

    updatePotsAmounts: async (animation = true, potsInfo) => {
      const { pots = [], potsRit = [] } = potsInfo || {}

      const amounts = []

      for (let i = 0; i < 7; i++) amounts.push(pots[i])
      if (potsRit.length) { for (let i = 0; i < 7; i++) amounts.push(potsRit[i]) }

      const total = sum(amounts)

      potChips.forEach(async (chip, chipId) => {
        const isRowFirst = chip.row === 0
        const amount = isRowFirst ? total[chip.section][chip.column] : amounts[chipId]

        if (!amount) {
          if (!chip.getVisibility()) return null

          // Removed

          const animationConfig = animation && { duration: DURATION.BANK_CHIPS_COLLECTION }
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

        const chipOffsetX = COLUMN_GRID[chipLength < 3 ? (chipLength - 1) : 2][chip.column]
        const chipRitOffsetY = (BET_CHIP_HEIGHT + MARGIN_VERTICAL) - (chip.section * (BET_CHIP_HEIGHT + MARGIN_VERTICAL))
        const chipNotOffsetY = chip.section === 0 && pots.length >= 3 && interpolate(chipOffsetX, [-COLUMN_WIDTH, 0, COLUMN_WIDTH], [MARGIN_EDGE_VERTICAL, 0, MARGIN_EDGE_VERTICAL])
        const position = {
          x: points.bank.x + chipOffsetX,
          y: points.bank.y + chipRitOffsetY + chipNotOffsetY
        }

        if (!chip.getAmount()) {

          // Create

          const animationConfig = animation && { duration: DURATION.BANK_CHIPS_SHOW }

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
            await chip.setVisibility(true, animation && { duration: DURATION.BANK_CHIPS_SHOW / 2 })
            await chip.setVisibility(false, animation && { duration: DURATION.BANK_CHIPS_SHOW / 2 })
          }

          Promise.all([
            chip.setScale(1, animationConfig),
            chip.setPosition(position, animationConfig),
            visibility(),
          ])

          return
        }

        if (isRowFirst) {
          // Update

          const animationConfig = animation && { duration: DURATION.BANK_CHIPS_UPDATE }

          await chip.setScale(1.20, animationConfig)

          chip.setType(type)
          chip.setAmount(amount)

          await Promise.all([
            chip.setScale(1, animationConfig),
            chip.setPosition(position, animationConfig)
          ])
        }
      })
    },

    updateTotalPotAmount: (animation, amount, hidePot) => {
      if (!amount) return null
      setTotalPotAmount(amount, hidePot, animation)
    },

    collectChips: async (animation = true, chips = []) => {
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
      await animateTiming(collectProgress, 1, animation && { delay: duration * 0.95, duration })
      collectProgress.value = 0
      winChips.forEach(chip => {
        chip.timeline.value = 0
        chip.position.value = { x: 0, y: 0, reverse: false, active: false }
      })
    },

    reset: async (animation = true) => {
      await animateTiming(totalPotOpacity, 0, animation && { duration: DURATION.RESET })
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
          visibility={false}
          ref={(ref) => { potChips[index] = Object.assign({}, ref, { zIndex, section, sectionIndex, row, column }) }}
          style={{ zIndex }}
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
