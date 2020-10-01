import React, { useEffect, useMemo, useRef } from 'react'
import { useStores } from '@models'

import { PokerModalPlayerAction } from './../../poker-modal-player-action/poker-modal-player-action'
import { PokerModalPlayerRaiseAction } from './../../poker-modal-player-raise-action/poker-modal-player-raise-action'
import { PokerModalPlayerAdvanceAction } from './../../poker-modal-player-advance-action/poker-modal-player-advance-action'
import { PokerModalCommon } from '../../poker-modal-common/poker-modal-common'
import { PokerModalPlayerPostBlinds } from '../../poker-modal-player-post-blinds/poker-modal-player-post-blinds'

const ASYNC_STORAGE_MODAL_SETTINGS = 'ASYNC_STORAGE_MODAL_SETTINGS'
const rebuyModalDescription = 'You need to add more chips to the table in order to continue.'

export const useGameModals = function(ready, index) {
  const store = useStores()
  const table = store.PokerTables.getTable(index)
  const { isConnected, isInitialized, connector, isSeated, isPlaying, seatInfoDataList } = table

  const actionData = useRef({
    callAmount: 0,
    check: false,
    fold: false,
    raised: { max: 0, min: 0 },
  }).current

  const currentStatus = useRef({ betAmount: 0, isFolded: false, playersCount: 0 }).current
  const postBlindStatus = useRef(false)

  const userPostBlinds = useRef(null)
  const userActionMain = useRef(null)
  const userActionRaise = useRef(null)
  const userActionAdvance = useRef(null)

  const testBuyInModal = useRef(() => {
    store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 0 })
  }).current

  const showMainActions = useRef(() => {
    userActionAdvance.current && userActionAdvance.current.hide()
    userActionRaise.current && userActionRaise.current.hide()
    userActionMain.current && userActionMain.current.setData(actionData.callAmount, actionData.check, actionData.fold, !!actionData.raised)
    userActionMain.current && userActionMain.current.show()
  }).current

  const showRaiseActions = useRef(() => {
    const { min, max } = actionData.raised
    userActionMain.current && userActionMain.current.hide()
    userActionRaise.current && userActionRaise.current.setData(min, max)
    userActionRaise.current && userActionRaise.current.show()
  }).current

  const hideUserActions = useRef(() => {
    userActionMain.current && userActionMain.current.hide()
    userActionRaise.current && userActionRaise.current.hide()
  }).current

  const showAdvanceActions = useRef(data => {
    const { userAdvanceTurnOptions } = data
    userAdvanceTurnOptions.currentBetAmount = currentStatus.betAmount
    if (table.isPlaying && !currentStatus.isFolded && table.seatId !== +userAdvanceTurnOptions.seatId) {
      userActionAdvance.current && userActionAdvance.current.setData(userAdvanceTurnOptions)
      userActionAdvance.current && userActionAdvance.current.show()
    } else {
      userActionAdvance.current && userActionAdvance.current.hide()
    }
  }).current

  const hideAdvanceActions = useRef(() => {
    userActionAdvance.current && userActionAdvance.current.hide()
  }).current

  const updateCurrentStatus = useRef((data) => {
    if (data.seatId === table.seatId) {
      currentStatus.betAmount = data.betAmount
      currentStatus.isFolded = data.lastUserTurnAction === 'fold'
    }
  }).current

  const showPostBlinds = useRef(() => {
    userPostBlinds.current && userPostBlinds.current.show()
  }).current

  const hidePostBlinds = useRef(() => {
    userPostBlinds.current && userPostBlinds.current.hide()
  }).current

  const onPostBlindStatusChange = useRef((status) => {
    postBlindStatus.current = status
  }).current

  const hideAllModals = useRef(() => {
    hideUserActions()
    hideAdvanceActions()
    hidePostBlinds()
  }).current

  const userActionDataListener = useRef(data => {
    if (data && userActionMain.current) {
      const { seatId, userTurnOptions } = data
      if (userTurnOptions && table.seatId === +seatId) {
        actionData.callAmount = userTurnOptions.callAmount
        actionData.check = userTurnOptions.check
        actionData.fold = userTurnOptions.fold
        actionData.raised = userTurnOptions.raised
        hideAdvanceActions()
        showMainActions()
      } else {
        hideUserActions()
      }
    }
  }).current
  const onWinnerInfo = useRef(() => {
    hideAllModals()
    if (postBlindStatus.current) {
      table.setWaitForBigBlindTurn(postBlindStatus.current)
    }
  }).current

  const closeCommonModal = () => {
    store.PokerModals.hideCommonModal(table.tableId)
  }

  const leaveSeatAction = async () => {
    closeCommonModal()
    await table.leaveSeat()
  }

  const topUpAction = () => {
    closeCommonModal()
    store.PokerModals.setShowTopup(true)
  }

  const showCommonModal = () => {
    store.PokerModals.setCommonModal(table.tableId)
  }

  const commonModalData = useRef({
    buttons: [
      { label: 'Top-up', handler: topUpAction },
      { label: 'Buy chips', handler: closeCommonModal },
      { label: 'Leave seat', handler: leaveSeatAction },
    ],
    description: rebuyModalDescription,
    header: 'Rebuy',
  })

  useEffect(() => {
    if (isSeated && !isPlaying) {
      showPostBlinds()
    } else {
      hidePostBlinds()
    }
  }, [isSeated, isPlaying])

  useEffect(() => {
    const userData = seatInfoDataList[table.seatId]
    if (userData) {
      currentStatus.isFolded = userData.caption === 'fold'
    }
    currentStatus.playersCount = Object.keys(seatInfoDataList).length
  }, [seatInfoDataList])

  useEffect(() => {
    if (isConnected && isInitialized && connector) {
      connector
        .on('showSpinner', userActionDataListener)
        .on('winnerInfo', onWinnerInfo)
        .on('showRebuy', showCommonModal)
        .on('advancePlayerAction', showAdvanceActions)
        .on('lastUserTurnDetails', updateCurrentStatus)
    }
  }, [isConnected, isInitialized, connector])

  useEffect(() => {
    return () => {
      connector && connector
        .removeListener('showSpinner', userActionDataListener)
        .removeListener('winnerInfo', onWinnerInfo)
        .removeListener('showRebuy', showCommonModal)
        .removeListener('advancePlayerAction', showAdvanceActions)
        .removeListener('lastUserTurnDetails', updateCurrentStatus)
    }
  }, [])

  const testUserTurnModal = () => {
    showMainActions()
  }

  const modals = useMemo(() => (
    <>
      <PokerModalPlayerPostBlinds ref={userPostBlinds} tableIndex={index} onStateChange={onPostBlindStatusChange}/>
      <PokerModalPlayerAction ref={userActionMain} tableIndex={index} onRaisePress={showRaiseActions} />
      <PokerModalPlayerRaiseAction ref={userActionRaise} tableIndex={index} onCloseModal={showMainActions} />
      <PokerModalPlayerAdvanceAction ref={userActionAdvance} tableIndex={index} onCloseModal={hideAdvanceActions} />
      <PokerModalCommon showCommonPopup={commonModalData} tableIndex={index} onCloseModal={closeCommonModal} />
    </>
  ), [])

  return {
    testBuyInModal,
    testUserTurnModal,
    modals,
  }
}
