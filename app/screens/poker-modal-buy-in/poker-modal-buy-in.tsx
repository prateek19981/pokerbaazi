import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef } from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalBuyInComponent } from './poker-modal-buy-in-component'

const PokerModalBuyInInternal: Component = observer(() => {
  const store = useStores()
  const buyInModalRef = useRef(null)
  const table = store.PokerTables.getActiveTable()
  const isVisible = store.PokerTables.showBuyIn.isVisible
  const timer = useRef(null)
  const isLoading = useRef<boolean>(true)
  const joinGameInPressed = useRef<boolean>(false)
  const { gameMinBuyIn, gameMaxBuyIn, userStake, reserveSeatTimer, reserveSeatMessage = '', gameBigBlind, gameSmallBlind, gameTitle } = table || {}

  const resetTimer = useRef(() => {
    buyInModalRef.current.setCountDown(0)
    timer.current && clearInterval(timer.current)
    store.PokerTables.setShowBuyIn({ isVisible: false })
  }).current

  const unReserveSeat = useCallback(async () => {
    if (!joinGameInPressed.current) {
      store.PokerTables.setShowBuyIn({ isVisible: false })
      table.setReserveSeatMessage('')
      const data = await table.c.reserveSeat(store.PokerTables.showBuyIn.seatId, false)
      table.setReserveSeatDetails(data)
      table.setReserveTimer(0)
    }
  }, [reserveSeatTimer])

  const joinGame = useCallback(async (buyIn, extraParam) => {
    joinGameInPressed.current = true
    const data = await table.c.joinGame(store.PokerTables.showBuyIn.seatId, buyIn, extraParam)
    table.setJoinGameDetails(data)
  }, [table])

  useEffect(() => {
    if (userStake || userStake === 0) buyInModalRef.current.setBalance(userStake)
  }, [userStake])

  useEffect(() => {
    gameMinBuyIn && buyInModalRef.current.setMinBuyInRef(gameMinBuyIn)
    gameMaxBuyIn && buyInModalRef.current.setMaxBuyInRef(gameMaxBuyIn)
    gameMinBuyIn && gameMaxBuyIn && buyInModalRef.current.setBuyInData(gameMinBuyIn, gameMaxBuyIn)
  }, [gameMaxBuyIn, gameMinBuyIn])

  useEffect(() => {
    (async () => {
      if (isVisible) {
        if (store.PokerTables.showBuyIn.seatId !== -1) {
          joinGameInPressed.current = false
          buyInModalRef.current.setIsLoading(true)
          isLoading.current = true
          table.setReserveSeatMessage('')
          const data = await table.c.reserveSeat(store.PokerTables.showBuyIn.seatId, true)
          table.setReserveSeatDetails(data)
        }
      } else {
        resetTimer()
      }
    })()
  }, [isVisible, table])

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
    if (reserveSeatTimer || reserveSeatMessage) {
      buyInModalRef.current.setSliderContent(gameMaxBuyIn)
      buyInModalRef.current.setReserveSeatMessage(reserveSeatMessage || 'Message: Cannot reserve seat on the table!')
      buyInModalRef.current.setBuyInInput(gameMaxBuyIn)
      buyInModalRef.current.setReserveTimer(reserveSeatTimer)
      buyInModalRef.current.setIsLoading(false)
      isLoading.current = false
    }
  }, [reserveSeatTimer, reserveSeatMessage, gameMaxBuyIn])

  useEffect(() => {
    if (isVisible && reserveSeatTimer && !isLoading.current) {
      let count = reserveSeatTimer
      buyInModalRef.current.setCountDown(count)

      timer.current = setInterval(() => {
        if (count > 0) {
          buyInModalRef.current.setCountDown(count--)
        } else {
          resetTimer()
        }
      }, 1000)
    }
  }, [reserveSeatTimer])

  return (
    <PokerModalBuyInComponent
      ref={buyInModalRef}
      resetTimer={resetTimer}
      unReserveSeat={unReserveSeat}
      joinGame={joinGame}
      gameBigBlind={gameBigBlind}
      gameSmallBlind={gameSmallBlind}
      gameTitle={gameTitle}
    />
  )
})

export const PokerModalBuyIn = memo(PokerModalBuyInInternal)
