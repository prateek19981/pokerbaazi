import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalPlayerAdvanceAction } from './../../poker-modal-player-advance-action/poker-modal-player-advance-action'
import { PokerModalCommon } from '../../poker-modal-common/poker-modal-common'
import { PokerModalPlayerPostBlinds } from '../../poker-modal-player-post-blinds/poker-modal-player-post-blinds'

const rebuyModalDescription = 'You need to add more chips to the table in order to continue.'

export const useGameModals = function(table, isDomReady) {
  const store = useStores()
  const {
    roomId: tableId,
    isConnected,
    isInitialized,
    isSeated,
    isPlaying,
    isFolded,
    isAutoPostBB,
    seatInfoDataList,
    userActions,
    advanceActions,
    lastBetAmount,
    postBlindStatus
  } = table

  const userActionsData = useRef(null)

  const userPostBlinds = useRef(null)
  const userActionMain = useRef(null)
  const userActionRaise = useRef(null)
  const userActionAdvance = useRef(null)

  const showMainActions = useRef(() => {
    userActionAdvance.current && userActionAdvance.current.hide()
    userActionRaise.current && userActionRaise.current.hide()
    userActionMain.current && userActionMain.current.setData(userActionsData.current)
    userActionMain.current && userActionMain.current.show()
  }).current

  const showRaiseActions = useRef(() => {
    const { min, max } = userActionsData.current.raised
    userActionMain.current && userActionMain.current.hide()
    userActionRaise.current && userActionRaise.current.setData(min, max)
    userActionRaise.current && userActionRaise.current.show()
  }).current

  const hideUserActions = useRef(() => {
    userActionMain.current && userActionMain.current.hide()
    userActionRaise.current && userActionRaise.current.hide()
  }).current

  const showAdvanceActions = useRef(advanceActions => {
    userActionAdvance.current && userActionAdvance.current.setData(advanceActions)
    userActionAdvance.current && userActionAdvance.current.show()
  }).current

  const hideAdvanceActions = useRef(() => {
    userActionAdvance.current && userActionAdvance.current.hide()
  }).current

  const showPostBlinds = useRef((postBlindStatus) => {

    userPostBlinds.current && userPostBlinds.current.show(postBlindStatus)
  }).current

  const hidePostBlinds = useRef((postBlindStatus) => {
    userPostBlinds.current && userPostBlinds.current.hide(postBlindStatus)
  }).current

  // const onPostBlindStatusChange = useRef((status) => {
  //   table.setPostBlindStatus(status)
  // }).current

  const hideAllModals = useRef(() => {
    hideUserActions()
    hideAdvanceActions()
    hidePostBlinds(postBlindStatus)
  }).current

  const closeCommonModal = useCallback(() => {
    store.PokerModals.hideCommonModal(tableId)
  }, [tableId])

  const topUpAction = useRef(() => {
    closeCommonModal()
    store.PokerModals.setShowTopup(true)
  }).current

  const leaveSeatAction = useRef(() => {
    closeCommonModal()
    table.leaveSeat()
  }).current

  const commonModalData = useRef({
    buttons: [
      { label: 'Top-up', handler: topUpAction },
      { label: 'Buy chips', handler: closeCommonModal },
      { label: 'Leave seat', handler: leaveSeatAction },
    ],
    description: rebuyModalDescription,
    header: 'Rebuy',
  })

  // useEffect(() => {
  //   if (isSeated && !isPlaying) {
  //     showPostBlinds()
  //   } else {
  //     hidePostBlinds()
  //   }
  // }, [isSeated, isPlaying])

  useEffect(() => {
    console.log('postBlindStatus', postBlindStatus)
    if (postBlindStatus && !isPlaying) {
      showPostBlinds(postBlindStatus)
    } else {
      hidePostBlinds(postBlindStatus)
    }
  }, [postBlindStatus])

  useEffect(() => {
    console.log('userActions')
    if (userActions) {
      userActionsData.current = userActions
      showMainActions()
    } else {
      hideUserActions()
    }
  }, [userActions])

  useEffect(() => {
    if (advanceActions) {
      showAdvanceActions(advanceActions)
    } else {
      hideAdvanceActions()
    }
  }, [advanceActions])

  const testUserTurnModal = useRef(() => showMainActions()).current
  const testBuyInModal = useRef(() => store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 0 })).current

  const modals = useMemo(() => (
    <>
      <PokerModalPlayerPostBlinds ref={userPostBlinds} table={table}/>
      <PokerModalPlayerAction ref={userActionMain} table={table} onRaisePress={showRaiseActions} />
      <PokerModalPlayerRaiseAction ref={userActionRaise} table={table} onCloseModal={showMainActions} />
      <PokerModalPlayerAdvanceAction ref={userActionAdvance} table={table} onCloseModal={hideAdvanceActions} />
      <PokerModalCommon showCommonPopup={commonModalData} table={table} onCloseModal={closeCommonModal} />
    </>
  ), [])

  return {
    testBuyInModal,
    testUserTurnModal,
    modals,
  }
}
