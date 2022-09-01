import React, { Ref, forwardRef, useImperativeHandle, useRef } from 'react'
import { PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { BlockUserChip, BlockUserChipRef } from './block-user-chip'
import { useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../common/common'

interface Seat {
  seatId: number
  amount: number
}

export interface BlockUserChipsRef {
  betChips: (animation: boolean, seats: Seat[]) => Promise<void>
  collectChips: (animation: boolean) => Promise<void>
  reset: () => void
}

export interface BlockUserChipsProps {
  ref?: Ref<BlockUserChipsRef>
  duration: DURATION_TYPE
  points: PlayerPoints,
}

export const BlockUserChips: React.FunctionComponent<BlockUserChipsProps> = forwardRef((props, ref) => {
  const {
    points,
    duration,
  } = props

  const chipsRefs = useRef<BlockUserChipRef[]>([])
  const collectProgress = useSharedValue<number>(0)

  useImperativeHandle(ref, () => ({
    betChips: async (animation = true, chips = []) => {
      if (!chips.length) return

      await Promise.all(
        chips.map(async ({ seatId, amount }) => {

          const chipRef = chipsRefs.current[seatId]

          if (!chipRef) return null

          const currentAmount = chipRef.getAmount()

          chipRef.setAmount(amount)

          if (currentAmount && currentAmount !== amount) {
            const durationBump = duration.USER_CHIPS_BUMP / 2
            await animateTiming(chipRef.betProgress, 2, animation && { duration: durationBump })
            await animateTiming(chipRef.betProgress, 1, animation && { duration: durationBump })
            return
          }

          const durationBet = duration.USER_CHIPS_BET
          await animateTiming(chipRef.betProgress, 1, animation && { duration: durationBet })
        })
      )
    },

    collectChips: async (animation = true) => {
      await animateTiming(collectProgress, 1, animation && { duration: duration.USER_CHIPS_COLLECTION / 2 })
      await Promise.all(chipsRefs.current.map(async (chipRef) => {
        if (chipRef.betProgress) {
          chipRef.betProgress.value = 0
        }
        chipRef.setAmount(0)
      }))
      collectProgress.value = 0
    },

    reset: () => {
      collectProgress.value = 0
      chipsRefs.current.forEach(chipRef => {
        chipRef.betProgress.value = 0
        chipRef.setAmount(0)
      })
    },
  }))

  const components = points.chips.map((point, index) => {
    const key = `block-bet-chip-${index}`

    return (
      <BlockUserChip
        key={key}
        point={point}
        collectProgress={collectProgress}
        ref={(ref) => { chipsRefs.current[index] = ref }}
      />
    )
  })

  return (<>{components}</>)
})
