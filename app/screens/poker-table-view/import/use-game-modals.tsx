import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalBuyIn } from '../../poker-modal-buy-in/poker-modal-buy-in'
import { View } from 'react-native'
import { Storage } from '@utils'
import { PokerModalGameTableStats, PokerModalOpponent } from '@screens'

const ASYNC_STORAGE_MODAL_SETTINGS = 'ASYNC_STORAGE_MODAL_SETTINGS'

export const useGameModals = function(ready, index) {
  const store = useStores()
  const table = store.PokerTableMain.getOpenTable(index)

  const actionData = useRef({
    callAmount: 0,
    check: false,
    fold: false,
    raised: { max: 0, min: 0 },
  }).current

  const userActionMain = useRef(null)
  const userActionRaise = useRef(null)

  const testBuyInModal = () => {
    store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 0 })
  }

  const showMainActions = () => {
    userActionRaise.current.start(false)
    userActionMain.current.setData(actionData.callAmount, actionData.check, actionData.fold, !!actionData.raised)
    userActionMain.current.start(true)
  }

  const showRaiseActions = () => {
    const { min, max } = actionData.raised
    userActionMain.current.start(false)
    userActionRaise.current.setData(min, max)
    userActionRaise.current.start(true)
  }

  const hideUserActions = () => {
    userActionMain.current.start(false)
    userActionRaise.current.start(false)
  }

  // @ts-ignore
  useEffect(() => {
    const userActionDataListener = data => {
      if (data && userActionMain.current) {
        const { seatId, userTurnOptions } = data
        if (table.seatId === +seatId) {
          actionData.callAmount = userTurnOptions.callAmount
          actionData.check = userTurnOptions.check
          actionData.fold = userTurnOptions.fold
          actionData.raised = userTurnOptions.raised
          showMainActions()
        } else {
          hideUserActions()
        }
      }
    }
    // if (table.isConnected && table.isInitialized) {
    //   const tableConnector = table.tableConnector
    //   tableConnector.on('showSpinner', userActionDataListener)
    //   return () => {
    //     tableConnector.removeAllListeners('showSpinner')
    //   }
    // }
    if (table.isConnected && table.isInitialized) {
      const tableEventEmitter = table.tableEventEmitter
      tableEventEmitter.on('showSpinner', userActionDataListener).on('winnerInfo', hideUserActions)
      return () => {
        tableEventEmitter
          .removeListener('showSpinner', userActionDataListener)
          .removeListener('winnerInfo', hideUserActions)
      }
    }
  }, [table.isConnected, table.isInitialized])

  const testUserTurnModal = () => {
    showMainActions()
  }
  const renderModals = () => (
    <>
      <PokerModalPlayerAction ref={userActionMain} tableIndex={index} onRaisePress={showRaiseActions} />

      <PokerModalPlayerRaiseAction ref={userActionRaise} tableIndex={index} onCloseModal={showMainActions} />
    </>
  )

  return {
    testBuyInModal,
    testUserTurnModal,
    renderModals,
  }
}
