import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { StaticPoint } from '../../../../import/use-game-points'
import { CustomFastText, CustomImage } from '@components'
import { BET_CHIP_HEIGHT, BET_CHIP_WIDTH, CHIP_SIZE, styles } from '../../block-bank-chips.style'
import { Device, images } from '@utils'
import { getChipType } from '../../block-bank-chips.props'
import { colors } from '@theme'

export interface PotChipsRef {
  updatePotChips: (pots: string[]) => void
  collectChips: (animate: boolean) => Promise<boolean>
  reset: () => void
}

interface PotChipsProps {
  ref: Ref<PotChipsRef>
  bank: StaticPoint
}

interface PotProps {
  potIndex: number
  totalPots: number
  pot: string
  bank: StaticPoint
  collectProgress: Reanimated.SharedValue<number>
}

const MARGIN_HORIZONTAL = 5 * Device.tableScale
const MARGIN_VERTICAL = 4 * Device.tableScale

const SHIFT_HORIZONTAL = (BET_CHIP_WIDTH + MARGIN_HORIZONTAL) / 2
const SHIFT_VERTICAL = BET_CHIP_HEIGHT + MARGIN_VERTICAL

const PotPosition = [
  [{ offsetX: 0, offsetY: SHIFT_VERTICAL }], // 0 - Total Pots Cannot be 0
  [{ offsetX: 0, offsetY: SHIFT_VERTICAL }], // 1
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }], // 2
  [{ offsetX: 0, offsetY: 0 }, { offsetX: 0 - SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }], // 3
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }], // 4
  [{ offsetX: 0, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: -SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }], // 5
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: -SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }], // 6
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: -SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: 0, offsetY: -SHIFT_VERTICAL }], // 7
]

const getPotOffset = (potIndex: number, totalPots: number) => {
  'worklet'
  if (totalPots > PotPosition.length - 1) totalPots = PotPosition.length - 1
  if (totalPots < 1) totalPots = 1
  return PotPosition[totalPots][potIndex] || PotPosition[totalPots][PotPosition[totalPots].length - 1]
}

const Pot: React.FunctionComponent<PotProps> = memo((props) => {

  const { bank, potIndex = 0, pot = [], collectProgress, totalPots = 1 } = props

  const containerStyle = useAnimatedStyle(() => {
    const width = interpolate(collectProgress.value, [0, 1], [BET_CHIP_WIDTH, CHIP_SIZE], Extrapolation.CLAMP)
    const { offsetX, offsetY } = getPotOffset(potIndex, totalPots)
    const translateX = interpolate(collectProgress.value, [0, 1], [bank.x + offsetX, bank.x], Extrapolation.CLAMP)
    const translateY = interpolate(collectProgress.value, [0, 1], [bank.y + offsetY, bank.y], Extrapolation.CLAMP)
    const backgroundColor = interpolateColor(collectProgress.value, [0, 1], [colors.palette.blackT30, colors.palette.transparent])
    return {
      width,
      backgroundColor,
      transform: [
        { translateX },
        { translateY }
      ]
    }
  })

  if (!pot) { return null }

  return (
    <Reanimated.View style={[styles.Container, containerStyle]}>
      <CustomImage pointerEvents={'none'} style={styles.Chip} source={images[getChipType(potIndex)]} resizeMode={'contain'} />
      <CustomFastText style={styles.Amount}>
        {String(pot).replace('BB', '')}
        <CustomFastText style={[styles.Amount, styles.AmountBB]}>{String(pot).includes('BB') ? 'BB' : ''}</CustomFastText>
      </CustomFastText>
    </Reanimated.View>
  )
})

const PotChipsComponent = forwardRef((props: PotChipsProps, ref: Ref<PotChipsRef>) => {

  const { bank } = props

  const [potChips, setPotChips] = useState<string[]>([])
  const collectProgress = useSharedValue(0, true)

  const updatePotChips = useRef((pots: string[]) => {
    collectProgress.value = 0
    setPotChips(pots)
  }).current

  const collectChips = useRef((animate): Promise<boolean> => {
    return new Promise((resolve) => {
      if (animate) {
        collectProgress.value = 0
        collectProgress.value = withTiming(1, { duration: 450 }, (finished) => {
          if (finished) { runOnJS(setPotChips)([]) }
          runOnJS(resolve)(finished)
        })
      } else {
        collectProgress.value = 1
        setPotChips([])
        resolve(true)
      }
    })
  }).current

  const reset = useRef(() => {
    setPotChips([])
    collectProgress.value = 0
  }).current

  useImperativeHandle(ref, () => ({ updatePotChips, collectChips, reset }))

  if (!potChips.length) { return null }

  return (
    potChips.map((pot, potIndex) => {
      return (
        <Pot bank={bank} key={`pot-chip-seat-id-potIndex-${potIndex}`} pot={pot} potIndex={potIndex} collectProgress={collectProgress} totalPots={potChips.length} />
      )
    })
  )
})

export const PotChips = memo(PotChipsComponent)
