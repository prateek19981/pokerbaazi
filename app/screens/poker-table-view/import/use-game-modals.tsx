import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalPlayerAdvanceAction } from './../../poker-modal-player-advance-action/poker-modal-player-advance-action'
import { PokerModalCommon } from '../../poker-modal-common/poker-modal-common'
import { PokerModalPlayerPostBlinds } from '../../poker-modal-player-post-blinds/poker-modal-player-post-blinds'
import { PokerModalJoinWaitingList } from '../../poker-modal-join-waiting-list/poker-modal-join-waiting-list'
import { PokerModalRejoin } from '../../poker-modal-rejoin/poker-modal-rejoin'

const rebuyModalDescription = 'You need to add more chips to the table in order to continue.'

export const useGameModals = function(table) {
  const store = useStores()
  const navigation = useNavigation()

  const {
    roomId: tableId,
    connected,
    initialized,
    userSeated,
    userInGame,
    isAutoPostBB,
    userSeatId,
    turnSeatId,
    allSeatsInfo,
    userTurnOptions,
    userAdvanceTurnOptions,
    currentBetAmount,
    showPostBlindCheckbox,
    gamePostBlind,
    userSeats,
    waitingListDetails,
    userState,
    isAutoSitout,
    gameShowRebuy,
    isTopUpPending,
    isTopUpSuccess
  } = table

  const isTopupVisible = store.PokerTables.showTopup.isVisible
  const isFolded = userState === 'fold'
  const isSitOut = userState === 'sitOut'
  const showReJoin = isSitOut && userSeated && !userInGame && !gameShowRebuy && !isTopUpPending && !isTopUpSuccess && !isTopupVisible
  const userActionsData = useRef(null)

  const userPostBlinds = useRef(null)
  const joinWaitingList = useRef(null)
  const reJoinTable = useRef(null)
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
    const { min, max } = userActionsData.current.raise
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
    userPostBlinds.current && userPostBlinds.current.setChecked(postBlindStatus)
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

  const closeCommonModal = useRef(() => {
    table.setGameShowRebuy(false)
  }).current

  const topUpAction = useRef(() => {
    closeCommonModal()
    store.PokerTables.setShowTopup(true)
  }).current

  const leaveSeatAction = useRef(() => {
    closeCommonModal()
    table.c.leaveSeat(table.seatId)
  }).current

  const buyChips = useRef(() => {
    closeCommonModal()
    navigation.navigate('HomeNavigator', { screen: 'CashierAddCash', params: { goBackRoute: 'PokerTableMain' } })
  }).current

  const commonModalData = useRef({
    buttons: [
      { label: 'Top-up', handler: topUpAction },
      { label: 'Buy chips', handler: buyChips },
      { label: 'Leave seat', handler: leaveSeatAction },
    ],
    description: rebuyModalDescription,
    header: 'Rebuy',
  })

  const showJoinWaitingList = useRef((waitingListDetails) => {
    joinWaitingList.current && joinWaitingList.current.show()
    joinWaitingList.current && joinWaitingList.current.setData(waitingListDetails)
  }).current

  const hideJoinWaitingList = useRef(() => {
    joinWaitingList.current && joinWaitingList.current.hide()
  }).current

  const showReJoinOption = useRef((isAutoSitout: boolean) => {
    reJoinTable.current.setData()
    reJoinTable.current.show()
  }).current

  const hideReJoinOption = useRef(() => {
    reJoinTable.current && reJoinTable.current.hide()
  }).current

  useEffect(() => {
    if (!userSeated || !userInGame) {
      hideUserActions()
      hideAdvanceActions()
    }
  }, [userSeated, userInGame])

  useEffect(() => {
    if (userSeated && showPostBlindCheckbox && !userInGame && userSeats.length >= 2) {
      showPostBlinds(gamePostBlind)
    } else {
      hidePostBlinds()
    }
  }, [showPostBlindCheckbox, gamePostBlind, userInGame, userSeated])

  useEffect(() => {
    if (userInGame && userTurnOptions && userSeatId === turnSeatId && !isFolded) {
      userActionsData.current = userTurnOptions
      showMainActions()
    } else {
      hideUserActions()
    }
  }, [userInGame && userTurnOptions, turnSeatId, isFolded])

  useEffect(() => {
    if (userInGame && userAdvanceTurnOptions && userSeatId !== turnSeatId && !isFolded) {
      showAdvanceActions({ ...userAdvanceTurnOptions, currentBetAmount })
    } else {
      hideAdvanceActions()
    }
  }, [userInGame, userAdvanceTurnOptions, turnSeatId, isFolded])

  useEffect(() => {
    if (!userSeated && waitingListDetails && waitingListDetails.showCheckbox) {
      showJoinWaitingList(waitingListDetails)
    } else {
      hideJoinWaitingList()
    }
  }, [waitingListDetails, userSeated])

  useEffect(() => {
    if (showReJoin) {
      showReJoinOption(isAutoSitout)
    } else {
      hideReJoinOption()
    }
  }, [showReJoin])

  const testUserTurnModal = useRef(() => showMainActions()).current
  const testBuyInModal = useRef(() => store.PokerTables.setShowBuyIn({ isVisible: true, seatId: 0 })).current

  const cachedModals = useMemo(() => (
    <>
      <PokerModalPlayerPostBlinds ref={userPostBlinds} table={table}/>
      <PokerModalJoinWaitingList ref={joinWaitingList} table={table}/>
      <PokerModalRejoin ref={reJoinTable} table={table}/>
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
