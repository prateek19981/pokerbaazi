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
import { ModalsEnabled } from '../poker-table-view.config'

export const useGameModals = function(table, state) {
  const store = useStores()
  const navigation = useNavigation()

  const {
    userTurnOptions,
    userAdvanceTurnOptions,
    currentBetAmount,
    showPostBlindCheckbox,
    waitingListDetails,
    isAutoSitout,
    showRebuy,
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
    showTableNoBalanceMessage,
    gamePostBlind
  } = state.gameState || { }

  const {
    isTopUpPending,
    isTopUpSuccess,
    userSeated,
    userSeats,
    userSeatId,
    userInGame,
  } = table || { }

  const isTopupVisible = store.PokerTables.showTopup.isVisible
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

  const hideCommonModal = useRef(() => {
    commonModal.current && commonModal.current.hide()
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
        id: 299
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
    reJoinTable.current && reJoinTable.current.setData()
    reJoinTable.current && reJoinTable.current.show()
  }).current

  const hideReJoinOption = useRef(() => {
    reJoinTable.current && reJoinTable.current.hide()
  }).current

  const showReBuyModal = useRef((gameReBuyDetails) => {
    reBuyModal.current && reBuyModal.current.show(gameReBuyDetails)
  }).current

  const hideReBuyModal = useRef(() => {
    reBuyModal.current && reBuyModal.current.hide()
  }).current

  const showAddOnModal = useRef((gameAddOnDetails) => {
    addOnModal.current && addOnModal.current.show(gameAddOnDetails)
  }).current

  const hideAddOnModal = useRef(() => {
    addOnModal.current && addOnModal.current.hide()
  }).current

  const showBountyModal = useRef((data) => {
    bountyModal.current && bountyModal.current.show(data)
  }).current

  const hideBountyModal = useRef(() => {
    bountyModal.current && bountyModal.current.hide()
  }).current

  const showTourneyMessageModal = useRef((data) => {
    tourneyMessageModal.current && tourneyMessageModal.current.show(data)
  }).current

  const hideTourneyMessageModal = useRef(() => {
    tourneyMessageModal.current && tourneyMessageModal.current.hide()
  }).current

  const showTourneyAddOnActionModal = useRef(() => {
    tourneyAddOnAction.current && tourneyAddOnAction.current.show()
  }).current

  const hideTourneyAddOnActionModal = useRef(() => {
    tourneyAddOnAction.current && tourneyAddOnAction.current.hide()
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
      showBreakModal(gameTableMessagesDetails)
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
      {ModalsEnabled.userActionMain && <PokerModalPlayerAction ref={userActionMain} table={table} onRaisePress={showRaiseActions} />}
      {ModalsEnabled.userActionRaise && <PokerModalPlayerRaiseAction ref={userActionRaise} table={table} state={state} onCloseModal={showMainActions} />}
      {ModalsEnabled.userActionAdvance && <PokerModalPlayerAdvanceAction ref={userActionAdvance} table={table} onCloseModal={hideAdvanceActions} />}
      {ModalsEnabled.userPostBlinds && <PokerModalPlayerPostBlinds ref={userPostBlinds} table={table} state={state} />}
      {ModalsEnabled.joinWaitingList && <PokerModalJoinWaitingList ref={joinWaitingList} table={table} />}
      {ModalsEnabled.tourneyBreak && <PokerModalTourneyBreak ref={tourneyBreak} state={state} />}
      {ModalsEnabled.reJoinTable && <PokerModalRejoin ref={reJoinTable} table={table} state={state} />}
      {ModalsEnabled.addOnModal && <PokerModalAddon ref={addOnModal} table={table} state={state} />}
      {ModalsEnabled.bountyModal && <PokerModalBounty ref={bountyModal} state={state} />}
      {ModalsEnabled.reBuyModal && <PokerModalRebuy ref={reBuyModal} table={table} state={state} />}
      {ModalsEnabled.tourneyAddOnAction && <PokerModalAddOnAction ref={tourneyAddOnAction} table={table} />}
      {ModalsEnabled.tourneyMessageModal && <PokerModalTourneyMessage ref={tourneyMessageModal} state={state} />}
      {ModalsEnabled.commonModal && <PokerModalCommon ref={commonModal} state={state} />}
    </>
  ), [state])

  return {
    testBuyInModal,
    testUserTurnModal,
    renderModals: () => cachedModals
  }
}
