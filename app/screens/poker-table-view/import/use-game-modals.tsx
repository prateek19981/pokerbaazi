import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalBuyIn } from '../../poker-modal-buy-in/poker-modal-buy-in'
import { View } from 'react-native'
import { Storage } from '@utils'
import { PokerModalOpponent } from '@screens'

const ASYNC_STORAGE_MODAL_SETTINGS = 'ASYNC_STORAGE_MODAL_SETTINGS'

export const useGameModals = function(ready, index) {
  const store = useStores()

  useEffect(() => {
    // const tableConnector = store.PokerTableMain.getOpenTable(index).tableConnector
    // tableConnector.on('showSpinner')
  }, [])

  const [isBuyInVisible, setBuyInVisible] = useState(false)
  const userActionMain = useRef(null)
  const userActionRaise = useRef(null)

  const testBuyInModal = () => {
    store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 0 })
  }

  const showMainActions = () => {
    userActionRaise.current.start(false)
    userActionMain.current.setData(250, true, false, true)
    userActionMain.current.start(true)
  }

  const showRaiseActions = () => {
    userActionMain.current.start(false)
    userActionRaise.current.setData(20, 200)
    userActionRaise.current.start(true)
  }

  const testUserTurnModal = () => {
    showMainActions()
  }
  const renderModals = () => (
    <>
      <PokerModalPlayerAction ref={userActionMain} tableIndex={index} onRaisePress={showRaiseActions} />

      <PokerModalPlayerRaiseAction ref={userActionRaise} tableIndex={index} onCloseModal={showMainActions} />

      <PokerModalBuyIn />

      <PokerModalOpponent/>
    </>
  )

  return {
    testBuyInModal,
    testUserTurnModal,
    renderModals,
  }
}
