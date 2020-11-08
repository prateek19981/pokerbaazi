import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalPlayerAdvanceAction } from './../../poker-modal-player-advance-action/poker-modal-player-advance-action'
import { PokerModalCommon } from '../../poker-modal-common/poker-modal-common'
import { PokerModalPlayerPostBlinds } from '../../poker-modal-player-post-blinds/poker-modal-player-post-blinds'
import { PokerModalJoinWaitingList } from '../../poker-modal-join-waiting-list/poker-modal-join-waiting-list'

const rebuyModalDescription = 'You need to add more chips to the table in order to continue.'

export const useGameModals = function(table) {
  const store = useStores()
  const {
    roomId: tableId,
    connected,
    initialized,
    isSeated,
    isPlaying,
    isFolded,
    isAutoPostBB,
    allSeatsInfo,
    userActions,
    advanceActions,
    lastBetAmount,
    postBlindStatus,
    waitingListUserIds,
    waitingListEnabled
  } = table

  const userActionsData = useRef(null)

  const userPostBlinds = useRef(null)
  const joinWaitingList = useRef(null)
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
    userPostBlinds.current && userPostBlinds.current.setChecked(postBlindStatus === 2)
    userPostBlinds.current && userPostBlinds.current.show()

  }).current

  const hidePostBlinds = useRef(() => {
    userPostBlinds.current && userPostBlinds.current.hide()
  }).current

  const hideAllModals = useRef(() => {
    hideUserActions()
    hideAdvanceActions()
    hidePostBlinds()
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
    table.c.leaveSeat(table.seatId)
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

  const showJoinWaitingList = useRef((waitingListUserIds) => {
    joinWaitingList.current && joinWaitingList.current.show()
    joinWaitingList.current && joinWaitingList.current.setData(waitingListUserIds)
  }).current

  const hideJoinWaitingList = useRef(() => {
    joinWaitingList.current && joinWaitingList.current.hide()
  }).current

  useEffect(() => {
    if (!isSeated || !isPlaying) {
      hideUserActions()
      hideAdvanceActions()
    }
  }, [isSeated, isPlaying])

  useEffect(() => {
    if (isSeated && postBlindStatus && !isPlaying) {
      showPostBlinds(postBlindStatus)
    } else {
      hidePostBlinds()
    }
  }, [postBlindStatus, isPlaying, isSeated])

  useEffect(() => {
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

  useEffect(() => {
    if (!isSeated && waitingListEnabled) {
      showJoinWaitingList(waitingListUserIds)
    } else {
      hideJoinWaitingList()
    }
  }, [waitingListEnabled, waitingListUserIds, isSeated])

  const testUserTurnModal = useRef(() => showMainActions()).current
  const testBuyInModal = useRef(() => store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 0 })).current

  const cachedModals = useMemo(() => (
    <>
      <PokerModalPlayerPostBlinds ref={userPostBlinds} table={table}/>
      <PokerModalJoinWaitingList ref={joinWaitingList} table={table}/>
      <PokerModalPlayerAction ref={userActionMain} table={table} onRaisePress={showRaiseActions} />
      <PokerModalPlayerRaiseAction ref={userActionRaise} table={table} onCloseModal={showMainActions} />
      <PokerModalPlayerAdvanceAction ref={userActionAdvance} table={table} onCloseModal={hideAdvanceActions} />
      <PokerModalCommon showCommonPopup={commonModalData} table={table} onCloseModal={closeCommonModal} />
    </>
  ), [])

  return {
    testBuyInModal,
    testUserTurnModal,
    renderModals: () => cachedModals,
  }
}
