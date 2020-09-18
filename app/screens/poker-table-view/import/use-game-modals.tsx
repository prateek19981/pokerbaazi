import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalBuyIn } from '../../poker-modal-buy-in/poker-modal-buy-in'
import { View } from 'react-native'
import { Storage } from '@utils'
import { PokerModalCommon, PokerModalGameTableStats, PokerModalOpponent } from '@screens'

const ASYNC_STORAGE_MODAL_SETTINGS = 'ASYNC_STORAGE_MODAL_SETTINGS'

export const useGameModals = function(ready, index) {
  const store = useStores()
  const table = store.PokerTableMain.getTable(index)
  const { isConnected, isInitialized, tableConnector } = table

  const actionData = useRef({
    callAmount: 0,
    check: false,
    fold: false,
    raised: { max: 0, min: 0 },
  }).current

  const userActionMain = useRef(null)
  const userActionRaise = useRef(null)

  const testBuyInModal = useRef(() => {
    store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 0 })
  }).current

  const showMainActions = useRef(() => {
    userActionRaise.current.start(false)
    userActionMain.current.setData(actionData.callAmount, actionData.check, actionData.fold, !!actionData.raised)
    userActionMain.current.start(true)
  }).current

  const showRaiseActions = useRef(() => {
    const { min, max } = actionData.raised
    userActionMain.current.start(false)
    userActionRaise.current.setData(min, max)
    userActionRaise.current.start(true)
  }).current

  const hideUserActions = useRef(() => {
    userActionMain.current.start(false)
    userActionRaise.current.start(false)
  }).current

  const userActionDataListener = useRef(data => {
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
  }).current

  useEffect(() => {
    if (isConnected && isInitialized && tableConnector) {
      tableConnector.on('showSpinner', userActionDataListener).on('winnerInfo', hideUserActions)
    }
  }, [isConnected, isInitialized, tableConnector])

  useEffect(() => {
    return () => {
      tableConnector &&
        tableConnector
          .removeListener('showSpinner', userActionDataListener)
          .removeListener('winnerInfo', hideUserActions)
    }
  }, [])

  const testUserTurnModal = () => {
    showMainActions()
  }
  const renderModals = () => (
    <>
      <PokerModalPlayerAction ref={userActionMain} tableIndex={index} onRaisePress={showRaiseActions} />

      <PokerModalPlayerRaiseAction ref={userActionRaise} tableIndex={index} onCloseModal={showMainActions} />

      {/* <PokerModalCommon */}
      {/*  visible={true} */}
      {/*  showCommonPopup={{ */}
      {/*    buttons: [ */}
      {/*      { label: 'Top-up', handler: () => {} }, */}
      {/*      { label: 'Buy chips', handler: () => {} }, */}
      {/*      { label: 'Leave seat', handler: () => {} }, */}
      {/*    ], */}
      {/*    description: 'You need to add more chips to the table in order to continue.', */}
      {/*    header: 'Rebuy', */}
      {/*  }} */}
      {/*  onCloseModal={() => {}} */}
      {/* /> */}
    </>
  )

  return {
    testBuyInModal,
    testUserTurnModal,
    renderModals,
  }
}
