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
import { PokerModalTourneyBreak } from '../../poker-modal-tourney-break/poker-modal-tourney-break'
import { PokerModalRebuy } from '../../poker-modal-rebuy/poker-modal-rebuy'
import { PokerModalAddon } from '../../poker-modal-addon/poker-modal-addon'
import { PokerModalBounty } from '../../poker-modal-bounty/poker-modal-bounty'
import { PokerModalTourneyMessage } from '../../poker-modal-tourney-message/poker-modal-tourney-message'
import { PokerModalAddOnAction } from '../../poker-modal-addon-action/poker-modal-add-on-action'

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
    showRebuy,
    isTopUpPending,
    isTopUpSuccess,
    isSitOut,
    isFolded,
    showTableMessages,
    gameTableMessagesDetails,
    showTourneyBreak,
    gameTourneyBreakDetails,
    gameReBuyDetails,
    showAddOn,
    gameAddOnDetails,
    gameAddOn,
    tourneyBreakTimer,
    showBounty,
    gameBountyDetails,
    showTourneyWinner,
    gameTourneyWinnerDetails,
    showTableNoBalanceMessage
  } = table

  const isTopupVisible = store.PokerTables.showTopup.isVisible
  // const showReJoin = isSitOut && userSeated && !gameShowRebuy && !isTopUpPending && !isTopUpSuccess && !isTopupVisible
  const showReJoin = isSitOut && userSeated && !isTopUpPending && !isTopUpSuccess && !isTopupVisible
  const userActionsData = useRef(null)

  const userPostBlinds = useRef(null)
  const joinWaitingList = useRef(null)
  const reJoinTable = useRef(null)
  const userActionMain = useRef(null)
  const userActionRaise = useRef(null)
  const userActionAdvance = useRef(null)
  const commonModal = useRef(null)
  const reBuyModal = useRef(null)
  const addOnModal = useRef(null)
  const tourneyBreak = useRef(null)
  const bountyModal = useRef(null)
  const tourneyMessageModal = useRef(null)
  const tourneyAddOnAction = useRef(null)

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

  const hideCommonModal = useRef(() => {
    commonModal.current && commonModal.current.hide()
    table && table.setTableMessagesDetails()
  }).current

  const topUpAction = useRef(() => {
    hideCommonModal()
    store.PokerTables.setShowTopup(true)
  }).current

  const leaveSeatAction = useRef(() => {
    hideCommonModal()
    table.c.leaveSeat(table.seatId)
  }).current

  const buyChips = useRef(() => {
    hideCommonModal()
    navigation.navigate('HomeNavigator', { screen: 'CashierAddCash', params: { goBackRoute: 'PokerTableMain' } })
  }).current

  // FIXME: I am not able to wrap showCommonModal in useRef - Discuss.

  const showCommonModal = useRef((messageDetails) => {
    let data = { }

    if (messageDetails.id === 299) {
      data = {
        buttons: [
          { label: 'Top-up', handler: topUpAction },
          { label: 'Buy chips', handler: buyChips },
          { label: 'Leave seat', handler: leaveSeatAction }
        ],
        description: messageDetails.message,
        header: 'Rebuy',
      }
    } else {
      data = {
        buttons: [{ label: 'Ok', handler: hideCommonModal }],
        description: messageDetails.message,
        header: 'Info',
      }
    }

    commonModal.current && commonModal.current.show(data)
  }).current

  const showBreakModal = useRef((data) => {
    tourneyBreak.current && tourneyBreak.current.show(data)
  }).current

  const hideBreakModal = useRef(() => {
    tourneyBreak.current && tourneyBreak.current.hide()
  }).current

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

  const showReBuyModal = useRef((gameReBuyDetails) => {
    reBuyModal.current.show(gameReBuyDetails)
  }).current

  const hideReBuyModal = useRef(() => {
    reBuyModal.current.hide()
  }).current

  const showAddOnModal = useRef((gameAddOnDetails) => {
    addOnModal.current.show(gameAddOnDetails)
  }).current

  const hideAddOnModal = useRef(() => {
    addOnModal.current.hide()
  }).current

  const showBountyModal = useRef((data) => {
    bountyModal.current.show(data)
  }).current

  const hideBountyModal = useRef(() => {
    bountyModal.current.hide()
  }).current

  const showTourneyMessageModal = useRef((data) => {
    tourneyMessageModal.current.show(data)
  }).current

  const hideTourneyMessageModal = useRef(() => {
    tourneyMessageModal.current.hide()
  }).current

  const showTourneyAddOnActionModal = useRef(() => {
    tourneyAddOnAction.current.show()
  }).current

  const hideTourneyAddOnActionModal = useRef(() => {
    tourneyAddOnAction.current.hide()
  }).current

  useEffect(() => {
    if (!userSeated || !userInGame) {
      hideUserActions()
      hideAdvanceActions()
    }
  }, [userSeated, userInGame])

  useEffect(() => {
    if (userSeated && showPostBlindCheckbox && !userInGame && userSeats.length > 2) {
      showPostBlinds(gamePostBlind)
    } else {
      hidePostBlinds()
    }
  }, [showPostBlindCheckbox, gamePostBlind, userInGame, userSeated])

  useEffect(() => {
    if (userTurnOptions) {
      userActionsData.current = userTurnOptions
      showMainActions()
    } else {
      hideUserActions()
    }
  }, [userTurnOptions])

  useEffect(() => {
    if (userInGame && userAdvanceTurnOptions && !isFolded && !isSitOut) {
      showAdvanceActions({ ...userAdvanceTurnOptions, currentBetAmount })
    } else {
      hideAdvanceActions()
    }
  }, [userInGame, userAdvanceTurnOptions, isFolded, isSitOut])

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

  useEffect(() => {
    if (showTableNoBalanceMessage) {
      showCommonModal(gameTableMessagesDetails)
    } else {
      hideCommonModal()
    }
  }, [showTableNoBalanceMessage])

  useEffect(() => {
    if (showTableMessages) {
      showTourneyMessageModal(gameTableMessagesDetails)
    } else {
      hideTourneyMessageModal()
    }
  }, [showTableMessages])

  useEffect(() => {
    if (showTourneyBreak) {
      showBreakModal(table.gameTableMessagesDetails)
    } else {
      hideBreakModal()
    }
  }, [showTourneyBreak])

  useEffect(() => {
    if (tourneyBreakTimer) {
      tourneyBreak.current && tourneyBreak.current.setTimer(tourneyBreakTimer)
    }
  }, [tourneyBreakTimer])

  useEffect(() => {
    if (showRebuy) {
      showReBuyModal(gameReBuyDetails)
    } else {
      hideReBuyModal()
    }
  }, [showRebuy])

  useEffect(() => {
    if (showAddOn) {
      showAddOnModal(gameAddOnDetails)
    } else {
      hideAddOnModal()
    }
  }, [showAddOn])

  useEffect(() => {
    if (showBounty) {
      showBountyModal(gameBountyDetails)
    } else {
      hideBountyModal()
    }
  }, [showBounty])

  useEffect(() => {
    if (showTourneyWinner) {
      showBountyModal(gameTourneyWinnerDetails)
    } else {
      hideBountyModal()
    }
  }, [showTourneyWinner])

  useEffect(() => {
    if (gameAddOn) {
      showTourneyAddOnActionModal()
    } else {
      hideTourneyAddOnActionModal()
    }
  }, [gameAddOn])

  const testUserTurnModal = useRef(() => showMainActions()).current
  const testBuyInModal = useRef(() => store.PokerTables.setShowBuyIn({ isVisible: true, seatId: 0 })).current

  const cachedModals = useMemo(() => (
    <>
      <PokerModalPlayerAction ref={userActionMain} table={table} onRaisePress={showRaiseActions} />
      <PokerModalPlayerRaiseAction ref={userActionRaise} table={table} onCloseModal={showMainActions} />
      <PokerModalPlayerAdvanceAction ref={userActionAdvance} table={table} onCloseModal={hideAdvanceActions} />
      <PokerModalPlayerPostBlinds ref={userPostBlinds} table={table}/>
      <PokerModalJoinWaitingList ref={joinWaitingList} table={table}/>
      <PokerModalTourneyBreak ref={tourneyBreak} table={table}/>
      <PokerModalRejoin ref={reJoinTable} table={table}/>
      <PokerModalRebuy ref={reBuyModal} table={table}/>
      <PokerModalAddon ref={addOnModal} table={table}/>
      <PokerModalRebuy ref={reBuyModal} table={table}/>
      <PokerModalBounty ref={bountyModal} table={table}/>
      <PokerModalRebuy ref={reBuyModal} table={table}/>
      <PokerModalAddon ref={addOnModal} table={table}/>
      <PokerModalTourneyBreak ref={tourneyBreak} table={table}/>
      <PokerModalAddOnAction ref={tourneyAddOnAction} table={table}/>
      <PokerModalTourneyMessage ref={tourneyMessageModal} table={table}/>
      <PokerModalCommon ref={commonModal} />
    </>
  ), [])

  return {
    testBuyInModal,
    testUserTurnModal,
    renderModals: () => cachedModals,
  }
}
