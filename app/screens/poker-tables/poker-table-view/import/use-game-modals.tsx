import React, { useMemo, useRef } from 'react'
import { Keyboard } from 'react-native'

import { config } from '@config'
import { Device } from '@utils'

import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

import {
  PokerModalPlayerAction,
  PokerModalPlayerActionTutorial,
  PokerModalPlayerRaiseAction,
  PokerModalPlayerAdvanceAction,
  PokerModalCommon,
  PokerModalPlayerPostBlinds,
  PokerModalJoinWaitingList,
  PokerModalRejoin,
  PokerModalTourneyBreak,
  PokerModalRebuy,
  PokerModalAddon,
  PokerModalWinner,
  PokerModalTourneyMessage,
  PokerModalAddOnAction,
  PokerModalBuyIn,
  PokerModalDealAction,
  PokerModalDeal,
  PokerModalDealMessage,
  PokerModalHandStrengthMeter,
  PokerModalFindingOpponents,
  PokerModalHandId,
  PokerModalNarratorText,
  PokerModalCloseTutorial,
  PokerToolTipModal,
  PokerTableTutorialAnimations,
  PokerTutorialSecondHandModal
} from '../../poker-modals'
import { LobbyBuyinModal } from '../../../home-cash-games/components/lobby-buyin-modal/lobby-buyin-modal'
import { PokerModalReviewHandRanking } from '../../poker-modals/poker-modal-review-hand-ranking/poker-modal-review-hand-ranking'

interface Blocks {
  show: (...args) => void
  hide: (...args) => void
  setData: (...args) => void
}

export const useGameModals = function(table: PokerTableView, sharedComponents: SharedComponentsRef) {

  const modals = {
    playerAction: useRef<Blocks>(null),
    raiseAction: useRef<Blocks>(null),
    advanceAction: useRef<Blocks>(null),
    addOnAction: useRef<Blocks>(null),
    addOn: useRef<Blocks>(null),
    rebuy: useRef<Blocks>(null),
    reJoin: useRef<Blocks>(null),
    joinWaitingList: useRef<Blocks>(null),
    postBlinds: useRef<Blocks>(null),
    bounty: useRef<Blocks>(null),
    tourneyBreak: useRef<Blocks>(null),
    tourneyMessage: useRef<Blocks>(null),
    commonMessage: useRef<Blocks>(null),
    buyIn: useRef<Blocks>(null),
    dealAction: useRef<Blocks>(null),
    deal: useRef<Blocks>(null),
    dealMessage: useRef<Blocks>(null),
    handStrengthMeter: useRef(null),
    zoomBuyIn: useRef(null),
    findingOpponents: useRef<Blocks>(null),
    handId: useRef(null),
    activeTableLogs: useRef(null),
    narratorText: useRef(null),
    playerTutorialAction: useRef(null),
    reviewHandRanking: useRef(null),
    closeTutorial: useRef(null),
    tooltip: useRef(null),
    tableTutorialAnimations: useRef(null),
    tutorialSecondHand: useRef(null)
  }

  const showRaiseActions = useRef(() => {
    modals.raiseAction?.current?.show()
    modals.playerAction?.current?.hide()
    modals.playerTutorialAction?.current?.hide()
  }).current

  const showMainActions = useRef(() => {
    modals.playerAction?.current?.show()
    modals.playerTutorialAction?.current?.show()
    modals.raiseAction?.current?.hide()
    Keyboard.dismiss()
  }).current

  const hideAdvanceActions = useRef(() => {
    modals.advanceAction?.current?.hide()
  }).current

  const hideAllActions = useRef(() => {
    modals.advanceAction?.current?.hide()
    modals.playerAction?.current?.hide()
    modals.raiseAction?.current?.hide()
    modals.playerTutorialAction?.current?.hide()
  }).current

  const cachedModals = useMemo(() => (
    <>
      {config.ENABLED_MODALS.userActionMain && <PokerModalPlayerAction ref={modals.playerAction} table={table} onRaisePress={showRaiseActions} />}
      {config.ENABLED_MODALS.userActionRaise && <PokerModalPlayerRaiseAction ref={modals.raiseAction} table={table} onCloseModal={showMainActions} />}
      {config.ENABLED_MODALS.userActionAdvance && <PokerModalPlayerAdvanceAction ref={modals.advanceAction} table={table} onCloseModal={hideAdvanceActions} />}
      {config.ENABLED_MODALS.commonModal && <PokerModalCommon ref={modals.commonMessage} table={table} />}
      {config.ENABLED_MODALS.reJoinTable && <PokerModalRejoin ref={modals.reJoin} table={table} />}
      {config.ENABLED_MODALS.findingOpponents && table.isZoom && <PokerModalFindingOpponents ref={modals.findingOpponents} />}
      {config.ENABLED_MODALS.zoomModalBuyIn && table.isZoom && <LobbyBuyinModal ref={modals.zoomBuyIn} keyboardVerticalOffset={-140}/>}

      {config.ENABLED_MODALS.userPostBlinds && !table.isTourney && !table.isZoom && <PokerModalPlayerPostBlinds ref={modals.postBlinds} table={table} />}
      {config.ENABLED_MODALS.joinWaitingList && !table.isTourney && !table.isZoom && <PokerModalJoinWaitingList ref={modals.joinWaitingList} table={table} />}
      {config.ENABLED_MODALS.pokerModalBuyIn && !table.isTourney && !table.isZoom && <PokerModalBuyIn ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>}

      {config.ENABLED_MODALS.dealAction && table.isTourney && <PokerModalDealMessage ref={modals.dealMessage}/>}
      {config.ENABLED_MODALS.dealAction && table.isTourney && <PokerModalDealAction ref={modals.dealAction} table={table}/>}
      {config.ENABLED_MODALS.pokerModalDeal && table.isTourney && <PokerModalDeal ref={modals.deal} table={table} modals={modals}/>}
      {config.ENABLED_MODALS.tourneyBreak && table.isTourney && <PokerModalTourneyBreak ref={modals.tourneyBreak}/>}
      {config.ENABLED_MODALS.addOnModal && table.isTourney && <PokerModalAddon ref={modals.addOn} table={table}/>}
      {config.ENABLED_MODALS.winnerModal && table.isTourney && <PokerModalWinner ref={modals.bounty} />}
      {config.ENABLED_MODALS.reBuyModal && table.isTourney && <PokerModalRebuy ref={modals.rebuy} table={table}/>}
      {config.ENABLED_MODALS.tourneyAddOnAction && table.isTourney && <PokerModalAddOnAction ref={modals.addOnAction} table={table} />}
      {config.ENABLED_MODALS.tourneyMessageModal && <PokerModalTourneyMessage ref={modals.tourneyMessage} />}
      {config.ENABLED_MODALS.pokerModalMeter && <PokerModalHandStrengthMeter modals={modals} table={table} ref={modals.handStrengthMeter}/>}
      {config.ENABLED_MODALS.handId && !Device.isRelease && <PokerModalHandId ref={modals.handId}/>}
      {/* {config.ENABLED_MODALS.activeTableLogs && !Device.isRelease && store.DebuggerStore.tableLogsEnabled && <ActiveTableLogs ref={modals.activeTableLogs}/>} */}

      {/* Tutorial specific modals */}
      {config.ENABLED_MODALS.userTutorialAction && table?.isTutorial && <PokerModalPlayerActionTutorial ref={modals.playerTutorialAction} table={table} onRaisePress={showRaiseActions} />}
      {config.ENABLED_MODALS.narratorText && table?.isTutorial && <PokerModalNarratorText ref={modals.narratorText}/>}
      {config.ENABLED_MODALS.reviewHandRanking && table?.isTutorial && <PokerModalReviewHandRanking ref={modals.reviewHandRanking}/>}
      {config.ENABLED_MODALS.closeTutorial && table?.isTutorial && <PokerModalCloseTutorial ref={modals.closeTutorial} table={table}/>}
      {config.ENABLED_MODALS.tooltip && table?.isTutorial && <PokerToolTipModal ref={modals.tooltip}/>}
      {config.ENABLED_MODALS.tableTutorialAnimations && table?.isTutorial && <PokerTableTutorialAnimations ref={modals.tableTutorialAnimations} />}
      {config.ENABLED_MODALS.tutorialSecondHand && table?.isTutorial && <PokerTutorialSecondHandModal ref={modals.tutorialSecondHand} table={table} modals={modals}/>}
    </>
  ), [])

  return {
    ...modals,
    hideAllActions,
    renderModals: () => cachedModals
  }
}
