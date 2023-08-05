import React, { useMemo, useRef } from 'react'
import { Keyboard } from 'react-native'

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
  PokerModalReviewHandRanking,
  PokerModalCloseTutorial,
  PokerToolTipModal,
  PokerTableTutorialAnimations,
  PokerTutorialSecondHandModal,
  PokerModalTableInfo
} from '../../poker-modals'
import { LobbyBuyInModal } from '../../../home-cash-games/components/lobby-buyin-modal/lobby-buyin-modal'
import { Device, getGameListType, PLOTLINE_EVENTS, trackPlotlineEvent } from '@utils'
import { useStores } from '@models'
import { GameVariants } from '@constants'
interface Blocks {
  show: (...args) => void
  hide: (...args) => void
  setData: (...args) => void
}

export const useGameModals = function(table: PokerTableView, sharedComponents?: SharedComponentsRef) {
  const store = useStores()
  const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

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
    playerTutorialAction: useRef(null),
    narratorText: useRef(null),
    reviewHandRanking: useRef(null),
    closeTutorial: useRef(null),
    tooltip: useRef(null),
    tableTutorialAnimations: useRef(null),
    tutorialSecondHand: useRef(null),
    tableInfo: useRef<Blocks>(null)
  }

  const showRaiseActions = useRef(() => {
    const gameState = table.c.gameState
    trackPlotlineEvent(PLOTLINE_EVENTS.GAME_TABLE_RAISE_BAR_SHOWN, {
      table_id: table?.roomId,
      list_type: getGameListType(gameState),
      game_type: GameVariants[gameState?.gameId],
      big_blind: gameState.gameBigBlind,
      room_id: table.roomId
    })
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
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionMain) && <PokerModalPlayerAction ref={modals.playerAction} table={table} onRaisePress={showRaiseActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionRaise) && <PokerModalPlayerRaiseAction ref={modals.raiseAction} table={table} onCloseModal={showMainActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionAdvance) && <PokerModalPlayerAdvanceAction ref={modals.advanceAction} table={table} onCloseModal={hideAdvanceActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalCommon ref={modals.commonMessage} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalTableInfo ref={modals.tableInfo} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalReJoinTable) && <PokerModalRejoin ref={modals.reJoin} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalFindingOpponents) && table.isZoom && <PokerModalFindingOpponents ref={modals.findingOpponents} />}
      {(Device.isRelease || gameTableComponentsConfig.modalZoomBuyIn) && table.isZoom && <LobbyBuyInModal ref={modals.zoomBuyIn}/>}

      {(Device.isRelease || gameTableComponentsConfig.modalUserPostBlinds) && !table.isTourney && !table.isZoom && <PokerModalPlayerPostBlinds ref={modals.postBlinds} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalJoinWaitingList) && !table.isTourney && !table.isZoom && <PokerModalJoinWaitingList ref={modals.joinWaitingList} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalBuyIn) && !table.isTourney && !table.isZoom && <PokerModalBuyIn ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>}

      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && <PokerModalDealMessage ref={modals.dealMessage}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && <PokerModalDealAction ref={modals.dealAction} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalDeal) && table.isTourney && <PokerModalDeal ref={modals.deal} table={table} modals={modals}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyBreak) && table.isTourney && <PokerModalTourneyBreak ref={modals.tourneyBreak}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalAddOnModal) && table.isTourney && <PokerModalAddon ref={modals.addOn} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalWinnerModal) && table.isTourney && <PokerModalWinner ref={modals.bounty} />}
      {(Device.isRelease || gameTableComponentsConfig.modalReBuyModal) && table.isTourney && <PokerModalRebuy ref={modals.rebuy} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyAddOnAction) && table.isTourney && <PokerModalAddOnAction ref={modals.addOnAction} table={table} />}
      {/* PokerModalTourneyMessage is also used for showing Maintenance Message on Cash Tables */}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyMessageModal) && <PokerModalTourneyMessage ref={modals.tourneyMessage} />}
      {(Device.isRelease || gameTableComponentsConfig.modalMeter) && <PokerModalHandStrengthMeter modals={modals} table={table} ref={modals.handStrengthMeter}/>}

      {(Device.isRelease || gameTableComponentsConfig.modalHandId) && !Device.isRelease && <PokerModalHandId ref={modals.handId}/>}

      {/* Tutorial specific modals */}
      {(Device.isRelease || gameTableComponentsConfig.modalUserTutorialAction) && table?.isTutorial && <PokerModalPlayerActionTutorial ref={modals.playerTutorialAction} table={table} onRaisePress={showRaiseActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalNarratorText) && table?.isTutorial && <PokerModalNarratorText ref={modals.narratorText}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalReviewHandRanking) && table?.isTutorial && <PokerModalReviewHandRanking ref={modals.reviewHandRanking}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCloseTutorial) && table?.isTutorial && <PokerModalCloseTutorial ref={modals.closeTutorial} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTooltip) && table?.isTutorial && <PokerToolTipModal ref={modals.tooltip}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTableTutorialAnimations) && table?.isTutorial && <PokerTableTutorialAnimations ref={modals.tableTutorialAnimations} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTutorialSecondHand) && table?.isTutorial && <PokerTutorialSecondHandModal ref={modals.tutorialSecondHand} table={table} modals={modals}/>}

    </>
  ), [])

  return {
    ...modals,
    hideAllActions,
    renderModals: () => cachedModals
  }
}
