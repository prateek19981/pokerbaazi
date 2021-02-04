import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef, useState } from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalBuyInComponent } from './poker-modal-buy-in-component'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import * as Haptics from 'expo-haptics'

const PokerModalBuyInInternal: Component = observer(() => {
  const store = useStores()
  const buyInModalRef = useRef(null)
  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showBuyIn.isVisible
  const timer = useRef(null)
  const joinGameInPressed = useRef<boolean>(false)

  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)
  const gameState = useGameState(tableIndex)

  const {
    gameBigBlind,
    gameSmallBlind,
    gameId,
  } = gameState.state || { }

  const resetTimer = useRef(() => {
    buyInModalRef.current.setCountDown(0)
    timer.current && clearInterval(timer.current)
    store.PokerTables.setShowBuyIn({ isVisible: false })
  }).current

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
      }
    } catch (err) {
      console.error('Cannot vibrate: ', err)
    }
  }, [table, store.isAppMinimized])

  const unReserveSeat = async () => {
    if (!joinGameInPressed.current) {
      await table.c.reserveSeat(gameState.state.reservedSeatId, false)
    }
  }

  const joinGame = async (buyIn: number, extraParam) => {
    joinGameInPressed.current = true

    if (buyIn < gameState.state.gameMinBuyIn) {
      buyIn = gameState.state.gameMinBuyIn
    } else if (buyIn > gameState.state.gameMaxBuyIn) {
      buyIn = gameState.state.gameMaxBuyIn
    }

    await table.c.joinGame(gameState.state.reservedSeatId, buyIn, extraParam)
    resetTimer()
  }

  const updateModalUI = useRef((data) => {
    const { reserveSeatMessage = '', userStake, reserveSeatTimer, gameMinBuyIn, gameMaxBuyIn, reservedSeatId } = data
    const roundedMinBuyIn = Math.ceil(gameMinBuyIn)
    const roundedMaxBuyIn = Math.floor(gameMaxBuyIn)
    if (userStake || userStake === 0) { buyInModalRef.current.setBalance(userStake) }

    buyInModalRef.current.setReserveSeatMessage(reserveSeatMessage || '')
    buyInModalRef.current.setReserveTimer(reserveSeatTimer)

    if (reserveSeatTimer) {
      buyInModalRef.current.setMinBuyInRef(roundedMinBuyIn)
      buyInModalRef.current.setMaxBuyInRef(roundedMaxBuyIn)
      buyInModalRef.current.setBuyInData(roundedMinBuyIn, roundedMaxBuyIn)
      buyInModalRef.current.setSliderContent(roundedMaxBuyIn)
      buyInModalRef.current.setBuyInInput(roundedMaxBuyIn)

      let count = reserveSeatTimer
      buyInModalRef.current.setCountDown(count)

      timer.current = setInterval(() => {
        if (count > 0) { buyInModalRef.current.setCountDown(count--) }
        else { resetTimer() }
      }, 1000)
    }

    buyInModalRef.current.setIsLoading(false)
  }).current

  const setData = (data) => {
    const { reserveSeatTimer, reserveSeatMessage, reservedSeatId } = data
    if (reserveSeatTimer || reserveSeatMessage) {
      if (reservedSeatId >= 0) {
        vibrate()
        buyInModalRef.current.show()
        joinGameInPressed.current = false
        updateModalUI(data)
      }
    } else {
      resetTimer()
      buyInModalRef.current.hide()
    }
  }

  useEffect(() => {
    if (buyInModalRef.current) {
      (async () => {
        if (isVisible) {
          buyInModalRef.current.show()
          // if (store.PokerTables.showBuyIn.seatId >= 0) {
          joinGameInPressed.current = false
          buyInModalRef.current.setIsLoading(true)
          buyInModalRef.current.setReserveSeatMessage('')
          if (!store.PokerTables.showBuyIn.autoOpen && store.PokerTables.showBuyIn.seatId >= 0) {
            const data = await table.c.reserveSeat(store.PokerTables.showBuyIn.seatId, true)
            setData(data)
          } else {
            setData(gameState.state)
          }
          // }
        } else {
          resetTimer()
          buyInModalRef.current.hide()
        }
      })()
    }
  }, [isVisible])

  useEffect(() => {
    return () => resetTimer()
  }, [])

  return (
    <PokerModalBuyInComponent
      ref={buyInModalRef}
      resetTimer={resetTimer}
      unReserveSeat={unReserveSeat}
      joinGame={joinGame}
      gameBigBlind={gameBigBlind}
      gameSmallBlind={gameSmallBlind}
      gameId={gameId}
    />
  )
})

export const PokerModalBuyIn = memo(PokerModalBuyInInternal)
