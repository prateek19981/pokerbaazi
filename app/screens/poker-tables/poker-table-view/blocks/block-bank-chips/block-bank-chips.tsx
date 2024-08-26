import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { PotChips, PotChipsRef, TotalPot, TotalPotRef, WinChips, WinChipsRef } from './components'
import { BlockBankChipsProps, BlockBankChipsRef } from './block-bank-chips.props'
import { DURATION_BLOCKS } from '../../poker-table-view.config'

const BlockBankChipsComponent = forwardRef((props: BlockBankChipsProps, ref: Ref<BlockBankChipsRef>) => {
  const { points } = props

  const totalPotComponentRef = useRef<TotalPotRef>(null)
  const winChipsRef = useRef<WinChipsRef>(null)
  const potChipsRef = useRef<PotChipsRef>(null)

  const winChips = useRef(async (animate = true, winnerSeatIds: number[] = [], play: FunctionType = (sound: string) => {}, soundName = 'chipDistributionOpponent') => {
    // const finished = await potChipsRef.current?.collectChips(animate)
    potChipsRef.current?.collectChips()
    if (animate && winnerSeatIds?.length) {
      setTimeout(() => { play(soundName) }, DURATION_BLOCKS.BANK_CHIPS_WIN_DISTRIBUTE)
      winChipsRef.current?.winChips(winnerSeatIds)
    }
  }).current

  const updatePotsAmounts = useRef((pots: string[]) => {
    potChipsRef.current?.updatePotChips(pots)
  }).current

  const updateTotalPotAmount = useRef((amount: string, splashAmount: string = '') => {
    totalPotComponentRef.current?.updateTotalPotAmount(amount, splashAmount)
  }).current

  const animateSplashPot = useRef((duration?: number) => {
    totalPotComponentRef.current?.animateSplashPot(duration)
  }).current

  const reset = useRef(() => {
    potChipsRef.current?.reset()
    totalPotComponentRef.current?.reset()
    winChipsRef.current?.reset()
  }).current

  useImperativeHandle(ref, () => ({ animateSplashPot, winChips, updatePotsAmounts, updateTotalPotAmount, reset }))

  return (
    <>
      <PotChips ref={potChipsRef} bank={points.bank} />
      <WinChips ref={winChipsRef} bank={points.bank} points={points} />
      <TotalPot ref={totalPotComponentRef} />
    </>
  )
})

export const BlockBankChips = memo(BlockBankChipsComponent)
