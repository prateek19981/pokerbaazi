import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { PotChips, PotChipsRef, TotalPot, TotalPotRef, WIN_CHIPS_ANIMATION_TYPE, WinChips, WinChipsRef } from './components'
import { BlockBankChipsProps, BlockBankChipsRef } from './block-bank-chips.props'
import { DURATION_BLOCKS } from '../../poker-table-view.config'

const BlockBankChipsComponent = forwardRef((props: BlockBankChipsProps, ref: Ref<BlockBankChipsRef>) => {
  const { points } = props

  const totalPotComponentRef = useRef<TotalPotRef>(null)
  const winChipsRef = useRef<WinChipsRef>(null)
  const potChipsRef = useRef<PotChipsRef>(null)

  const winChips = useRef((animate: boolean, winnerSeatIds: number[], play: (soundName: string) => Promise<void>, soundName: string, splashWinnerSeatIds: number[]) => {
    potChipsRef.current?.collectChips()
    if (animate && winnerSeatIds?.length) {
      if (play) {
        setTimeout(() => { play(soundName) }, DURATION_BLOCKS.BANK_CHIPS_WIN_DISTRIBUTE)
      }
      winChipsRef.current?.winChips(winnerSeatIds, WIN_CHIPS_ANIMATION_TYPE.WIN, splashWinnerSeatIds)
    }
  }).current

  const collectAnteChips = useRef(async (seatIds: number[], animate: boolean = true): Promise<void> => {
    if (animate) {
      await winChipsRef.current?.winChips(seatIds, WIN_CHIPS_ANIMATION_TYPE.CHIP_COLLECT, [])
    }
  }).current

  const updatePotsAmounts = useRef((pots: string[]) => {
    potChipsRef.current?.updatePotChips(pots)
  }).current

  const updateTotalPotAmount = useRef((amount: string, splashAmount: string = '', isBombPot: boolean = false): void => {
    totalPotComponentRef.current?.updateTotalPotAmount(amount, splashAmount, isBombPot)
  }).current

  const animateSplashPot = useRef((duration?: number) => {
    totalPotComponentRef.current?.animateSplashPot(duration)
  }).current

  const reset = useRef(() => {
    potChipsRef.current?.reset()
    totalPotComponentRef.current?.reset()
    winChipsRef.current?.reset()
  }).current

  useImperativeHandle(ref, () => ({ animateSplashPot, winChips, updatePotsAmounts, updateTotalPotAmount, reset, collectAnteChips }))

  return (
    <>
      <PotChips ref={potChipsRef} bank={points.bank} />
      <WinChips ref={winChipsRef} bank={points.bank} points={points} />
      <TotalPot ref={totalPotComponentRef} />
    </>
  )
})

export const BlockBankChips = memo(BlockBankChipsComponent)
