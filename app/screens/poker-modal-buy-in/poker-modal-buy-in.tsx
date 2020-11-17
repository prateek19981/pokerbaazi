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
  const joinGameInPressed = useRef<boolean>(false)
  const { gameMinBuyIn, gameMaxBuyIn, gameBigBlind, gameSmallBlind, gameTitle } = table || {}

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
      table.updateModel(data)
      table.setReserveTimer(0)
    }
  }, [table])

  const joinGame = useCallback(async (buyIn, extraParam) => {
    joinGameInPressed.current = true
    const data = await table.c.joinGame(store.PokerTables.showBuyIn.seatId, buyIn, extraParam)
    table.updateModel(data)
    resetTimer()
  }, [table])

  const updateModalUI = useRef((data) => {
    if (data) {
      const { reserveSeatMessage = '', userStake, reserveSeatTimer, gameMinBuyIn, gameMaxBuyIn, reservedSeatId } = data
      if (userStake || userStake === 0) { buyInModalRef.current.setBalance(userStake) }

      if (reserveSeatMessage) {
        buyInModalRef.current.setReserveSeatMessage(reserveSeatMessage || 'Message: Cannot reserve seat on the table!')
      } else if (reserveSeatTimer) {
        buyInModalRef.current.setMinBuyInRef(gameMinBuyIn)
        buyInModalRef.current.setMaxBuyInRef(gameMaxBuyIn)
        buyInModalRef.current.setBuyInData(gameMinBuyIn, gameMaxBuyIn)

        buyInModalRef.current.setSliderContent(gameMaxBuyIn)
        buyInModalRef.current.setBuyInInput(gameMaxBuyIn)
        buyInModalRef.current.setReserveTimer(reserveSeatTimer)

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
    }
    buyInModalRef.current.setIsLoading(false)

  }).current

  useEffect(() => {
    if (buyInModalRef.current) {
      (async () => {
        if (isVisible) {
          buyInModalRef.current.show()
          if (store.PokerTables.showBuyIn.seatId !== -1) {
            joinGameInPressed.current = false
            buyInModalRef.current.setIsLoading(true)
            table.setReserveSeatMessage('')
            const data = await table.c.reserveSeat(store.PokerTables.showBuyIn.seatId, true)
            updateModalUI(data)
            table.updateModel(data)
          }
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
      gameTitle={gameTitle}
    />
  )
})

export const PokerModalBuyIn = memo(PokerModalBuyInInternal)
