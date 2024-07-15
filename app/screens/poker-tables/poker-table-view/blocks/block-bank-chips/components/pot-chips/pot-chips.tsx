import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { StaticPoint } from '../../../../import/use-game-points'
import { CustomFastText, CustomImage } from '@components'
import { BET_CHIP_HEIGHT, BET_CHIP_WIDTH, styles } from '../../block-bank-chips.style'
import { Device, images } from '@utils'
import { getStackChipType } from '../../block-bank-chips.props'
import { View } from 'react-native'

export interface PotChipsRef {
  updatePotChips: (pots: string[]) => void
  collectChips: () => void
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
}

const MARGIN_HORIZONTAL = 5 * Device.tableScale
const MARGIN_VERTICAL = 5 * Device.tableScale

export const SHIFT_HORIZONTAL = (BET_CHIP_WIDTH + MARGIN_HORIZONTAL) / 2
export const SHIFT_VERTICAL = BET_CHIP_HEIGHT + MARGIN_VERTICAL

const PotPosition = [
  [{ offsetX: 0, offsetY: SHIFT_VERTICAL }], // 0 - Total Pots Cannot be 0
  [{ offsetX: 0, offsetY: SHIFT_VERTICAL }], // 1
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }], // 2
  [{ offsetX: 0, offsetY: SHIFT_VERTICAL }, { offsetX: 0 - SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }], // 3
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }], // 4
  [{ offsetX: 0, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: -SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }], // 5
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: -SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }], // 6
  [{ offsetX: -SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: SHIFT_HORIZONTAL, offsetY: SHIFT_VERTICAL }, { offsetX: -SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: SHIFT_HORIZONTAL, offsetY: 0 }, { offsetX: -SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: SHIFT_HORIZONTAL * 2, offsetY: SHIFT_VERTICAL * 2 }, { offsetX: 0, offsetY: -SHIFT_VERTICAL }], // 7
]

const getPotOffset = (potIndex: number, totalPots: number) => {
  // 'worklet'
  if (totalPots > PotPosition.length - 1) totalPots = PotPosition.length - 1
  if (totalPots < 1) totalPots = 1
  return PotPosition[totalPots][potIndex] || PotPosition[totalPots][PotPosition[totalPots].length - 1]
}

const Pot: React.FunctionComponent<PotProps> = memo((props) => {

  const { bank, potIndex = 0, pot = [], totalPots = 1 } = props

  // const containerStyle = useAnimatedStyle(() => {
  //   const width = interpolate(collectProgress.value, [0, 1], [BET_CHIP_WIDTH, CHIP_SIZE], Extrapolation.CLAMP)
  //   const { offsetX, offsetY } = getPotOffset(potIndex, totalPots)
  //   const translateX = interpolate(collectProgress.value, [0, 1], [bank.x + offsetX, bank.x], Extrapolation.CLAMP)
  //   const translateY = interpolate(collectProgress.value, [0, 1], [bank.y + offsetY, bank.y], Extrapolation.CLAMP)
  //   const backgroundColor = interpolateColor(collectProgress.value, [0, 1], [colors.palette.blackT30, colors.palette.transparent])
  //   return {
  //     width,
  //     backgroundColor,
  //     transform: [
  //       { translateX },
  //       { translateY }
  //     ]
  //   }
  // })

  const containerStyle = useMemo(() => {
    const { offsetX, offsetY } = getPotOffset(potIndex, totalPots)
    return {
      transform: [
        { translateX: bank.x + offsetX },
        { translateY: bank.y + offsetY }
      ]
    }
  }, [potIndex, totalPots])

  // const amountStyle = useAnimatedStyle(() => {
  //   return {
  //     opacity: 1 - (collectProgress.value * 2),
  //   }
  // })

  if (!pot) { return null }

  return (
    <View style={[styles.Container, containerStyle]}>
      <CustomImage pointerEvents={'none'} style={styles.StackChip} source={images[getStackChipType(potIndex)]} contentFit={'contain'} />
      <CustomFastText style={styles.Amount}>
        {String(pot).replace('BB', '')}
        {String(pot).includes('BB') ? <CustomFastText style={[styles.Amount, styles.AmountBB]}>{'BB'}</CustomFastText> : null}
      </CustomFastText>
    </View>
  )
})

const PotChipsComponent = forwardRef((props: PotChipsProps, ref: Ref<PotChipsRef>) => {

  const { bank } = props

  const [potChips, setPotChips] = useState<string[]>([])

  const updatePotChips = useRef((pots: string[]) => {
    setPotChips(pots)
  }).current

  const collectChips = useRef((): void => {
    setPotChips([])
  }).current

  const reset = useRef(() => {
    setPotChips([])
  }).current

  useImperativeHandle(ref, () => ({ updatePotChips, collectChips, reset }))

  if (!potChips.length) { return null }

  return (
    potChips.map((pot, potIndex) => {
      return (
        <Pot bank={bank} key={`pot-chip-seat-id-potIndex-${potIndex}`} pot={pot} potIndex={potIndex} totalPots={potChips.length} />
      )
    })
  )
})

export const PotChips = memo(PotChipsComponent)
