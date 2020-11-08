import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef } from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalBuyInComponent } from './poker-modal-buy-in-component'

const PokerModalBuyInInternal: Component = observer(() => {
  const store = useStores()
  const buyInModalRef = useRef(null)
  const table = store.PokerTables.getActiveTable()
  const isVisible = store.PokerModals.showBuyIn.isVisible
  const modalData = store.PokerModals
  const timer = useRef(null)
  const isLoading = useRef<boolean>(true)
  const { minBuyIn, maxBuyIn, balance, reserveTimer, smallBlind, bigBlind, reserveSeatActionMessage = '' } = table || {}

  const resetTimer = useRef(() => {
    buyInModalRef.current.setCountDown(0)
    timer.current && clearInterval(timer.current)
    store.PokerModals.showBuyIn.isVisible && store.PokerModals.setShowBuyIn({ isVisible: false })
  }).current

  const unReserveSeat = useCallback(async () => {
    table.setShowHideBuyIn(true)
    table.setReserveSeatActionMessage('')
    await table.c.reserveSeat(store.PokerModals.showBuyIn.seatId, false)
    table.setReserveTimer(0)
  }, [table])

  const joinGame = useCallback(async (buyIn, extraParam) => {
    await table.c.joinGame(table.reservedSeatId, buyIn, extraParam)
  }, [table])

  useEffect(() => {
    if (balance || balance === 0) buyInModalRef.current.setBalance(balance)
  }, [balance])

  useEffect(() => {
    minBuyIn && buyInModalRef.current.setMinBuyInRef(minBuyIn)
    maxBuyIn && buyInModalRef.current.setMaxBuyInRef(maxBuyIn)
    minBuyIn && maxBuyIn && buyInModalRef.current.setBuyInData(minBuyIn, maxBuyIn)
  }, [maxBuyIn, minBuyIn])

  useEffect(() => {
    (async () => {
      if (isVisible) {
        if (store.PokerModals.showBuyIn.seatId !== -1) {
          buyInModalRef.current.setIsLoading(true)
          isLoading.current = true
          table.setShowHideBuyIn(true)
          table.setReserveSeatActionMessage('')
          await table.c.reserveSeat(store.PokerModals.showBuyIn.seatId, true)
        }
      } else {
        resetTimer()
      }
    })()
  }, [isVisible, store.PokerModals, table])

  useEffect(() => {
    return () => {
      resetTimer()
    }
  }, [resetTimer])

  useEffect(() => {
    if (buyInModalRef.current) {
      isVisible ? buyInModalRef.current.show() : buyInModalRef.current.hide()
    }
  }, [isVisible])

  useEffect(() => {
    if (reserveTimer || reserveSeatActionMessage) {
      buyInModalRef.current.setSliderContent(maxBuyIn)
      buyInModalRef.current.setReserveSeatMessage(
        reserveSeatActionMessage || 'Message: Cannot reserve seat on the table!',
      )
      buyInModalRef.current.setBuyInInput(maxBuyIn)
      buyInModalRef.current.setReserveTimer(reserveTimer)
      buyInModalRef.current.setIsLoading(false)
      isLoading.current = false
    }
  }, [reserveTimer, reserveSeatActionMessage, maxBuyIn, isLoading.current])

  useEffect(() => {
    if (isVisible && reserveTimer && !isLoading.current) {
      let count = reserveTimer
      buyInModalRef.current.setCountDown(count)

      timer.current = setInterval(() => {
        if (count > 0) {
          buyInModalRef.current.setCountDown(count--)
        } else {
          resetTimer()
        }
      }, 1000)
    }
  }, [isVisible, isLoading.current, reserveTimer])

  return (
    <PokerModalBuyInComponent
      ref={buyInModalRef}
      resetTimer={resetTimer}
      unReserveSeat={unReserveSeat}
      joinGame={joinGame}
    />
  )
})

export const PokerModalBuyIn = memo(PokerModalBuyInInternal)
