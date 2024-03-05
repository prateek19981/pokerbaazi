import React, { useMemo, useRef } from 'react'
import { Keyboard } from 'react-native'

import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

import {
  PokerModalAddon,
  PokerModalAddOnAction,
  PokerModalBuyIn,
  PokerModalCommon,
  PokerModalDeal,
  PokerModalDealAction,
  PokerModalDealMessage,
  PokerModalEVChopAction,
  PokerModalFindingOpponents,
  PokerModalFindingOpponentsRef,
  PokerModalGameInfo,
  PokerModalGameMessage,
  PokerModalGameMessageRef,
  PokerModalHandStrength,
  PokerModalHandStrengthMeter,
  PokerModalJoinWaitingList,
  PokerModalPlayerAction,
  PokerModalPlayerAdvanceAction,
  PokerModalPlayerPostBlinds,
  PokerModalPlayerRaiseAction,
  PokerModalRabbit,
  PokerModalRebuy,
  PokerModalRejoin,
  PokerModalRemoveChips,
  PokerModalRemoveChipsRef,
  PokerModalStraddle,
  PokerModalTourneyBreak,
  PokerModalTourneyMessage,
  PokerModalTourneyMessageRef,
  PokerModalWinner,
  PokerModalWinnerPopup,
} from '../../poker-modals'
import { Device, getGameListType, PLOTLINE_EVENTS, trackPlotlineEvent } from '@utils'
import { useStores } from '@models'
import { GameVariants } from '@constants'

interface Blocks {
  show: (...args) => void
  hide: (...args) => void
  setData: (...args) => void
}

export const useGameModals = function(table: PokerTableView, sharedComponents?: SharedComponentsRef, handleJoinSimilarTable?: FunctionType) {
  const store = useStores()
  const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig
  const { showDebugInfo } = store.DebuggerStore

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
    commonMessage: useRef<Blocks>(null),
    buyIn: useRef<Blocks>(null),
    dealAction: useRef<Blocks>(null),
    deal: useRef<Blocks>(null),
    dealMessage: useRef<Blocks>(null),
    handStrengthMeter: useRef(null),
    zoomBuyIn: useRef(null),
    gameInfo: useRef(null),
    straddle: useRef(null),
    rabbit: useRef(null),
    narratorText: useRef(null),
    reviewHandRanking: useRef(null),
    tooltip: useRef(null),
    tableInfo: useRef<Blocks>(null),
    evChopAction: useRef<Blocks>(null),
    winnerPopup: useRef<Blocks>(null),
    removeChips: useRef<PokerModalRemoveChipsRef>(null),
    gameMessage: useRef<PokerModalGameMessageRef>(null),
    tourneyMessage: useRef<PokerModalTourneyMessageRef>(null),
    findingOpponents: useRef<PokerModalFindingOpponentsRef>(null),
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
    modals.playerAction?.current?.hide(false)
  }).current

  const showMainActions = useRef(() => {
    modals.playerAction?.current?.show(undefined, false)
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
    modals.straddle?.current?.hide()
  }).current

  const cachedModals = useMemo(() => (
    <>
      {/** Debug/Staging builds modals */}
      {(!Device.isRelease && showDebugInfo && gameTableComponentsConfig.modalGameInfo) && <PokerModalGameInfo ref={modals.gameInfo} table={table} />}

      {/** Buttons around self player */}
      {(Device.isRelease || gameTableComponentsConfig.modalMeter) && (
        table.isTutorial
          ? <PokerModalHandStrengthMeter modals={modals} table={table} ref={modals.handStrengthMeter} />
          : <PokerModalHandStrength modals={modals} table={table} ref={modals.handStrengthMeter} />
      )}
      {(Device.isRelease || gameTableComponentsConfig.modalRemoveChips) && <PokerModalRemoveChips ref={modals.removeChips} table={table} />}

      {/** Non-critical buttons in footer */}
      {(Device.isRelease || gameTableComponentsConfig.modalStraddleTable) && <PokerModalStraddle ref={modals.straddle} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalRabbitTable) && <PokerModalRabbit ref={modals.rabbit} table={table} />}

      {/** Modals in center of the table */}
      {(Device.isRelease || gameTableComponentsConfig.modalFindingOpponents) && table?.isZoom && <PokerModalFindingOpponents ref={modals.findingOpponents} />}
      {(Device.isRelease || gameTableComponentsConfig.modalBlocksGameMessage) && <PokerModalGameMessage ref={modals.gameMessage} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyMessageModal) && table?.isTourney && <PokerModalTourneyMessage ref={modals.tourneyMessage} />}
      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && <PokerModalDealMessage ref={modals.dealMessage}/>}

      {/** Buttons in footer */}
      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && <PokerModalDealAction ref={modals.dealAction} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalUserPostBlinds) && !table.isTourney && !table.isZoom && <PokerModalPlayerPostBlinds ref={modals.postBlinds} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalJoinWaitingList) && !table.isTourney && !table.isZoom && <PokerModalJoinWaitingList ref={modals.joinWaitingList} buyInRef={modals.buyIn} table={table} handleJoinSimilarTable={handleJoinSimilarTable} />}
      {(Device.isRelease || gameTableComponentsConfig.modalReJoinTable) && <PokerModalRejoin ref={modals.reJoin} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyAddOnAction) && table.isTourney && <PokerModalAddOnAction ref={modals.addOnAction} table={table} />}

      {/** Critical buttons in footer */}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionAdvance) && <PokerModalPlayerAdvanceAction ref={modals.advanceAction} table={table} onCloseModal={hideAdvanceActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalEvChopAction) && <PokerModalEVChopAction ref={modals.evChopAction} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionMain) && <PokerModalPlayerAction ref={modals.playerAction} table={table} onRaisePress={showRaiseActions} sharedComponents={sharedComponents} />}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionRaise) && <PokerModalPlayerRaiseAction ref={modals.raiseAction} table={table} onCloseModal={showMainActions} />}

      {/** Modals */}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyBreak) && table.isTourney && <PokerModalTourneyBreak ref={modals.tourneyBreak}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalDeal) && table.isTourney && <PokerModalDeal ref={modals.deal} table={table} modals={modals}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalBuyIn) && !table.isTourney && !table.isZoom && <PokerModalBuyIn ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalReBuyModal) && table.isTourney && <PokerModalRebuy ref={modals.rebuy} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalAddOnModal) && table.isTourney && <PokerModalAddon ref={modals.addOn} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalWinnerModal) && table.isTourney && <PokerModalWinner ref={modals.bounty} />}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalCommon ref={modals.commonMessage} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalWinnerPopup) && (table.newGameEngine || table.isTourney) && !table.isTableAllInFold && <PokerModalWinnerPopup ref={modals.winnerPopup} table={table} />}

    </>
  ), [])

  return {
    ...modals,
    hideAllActions,
    renderModals: () => cachedModals
  }
}
