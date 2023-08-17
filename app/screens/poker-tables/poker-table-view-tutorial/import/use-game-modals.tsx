import React, { useMemo, useRef } from 'react'
import { Keyboard } from 'react-native'

import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

import {
  PokerModalPlayerAction,
  PokerModalPlayerActionTutorial,
  PokerModalPlayerTutorialRaiseAction,
  PokerModalPlayerAdvanceAction,
  PokerModalCommon,
  PokerModalRejoin,
  PokerModalTourneyMessage,
  PokerModalHandStrengthMeter,
  PokerModalHandId,
  PokerModalNarratorText,
  PokerModalReviewHandRanking,
  PokerModalCloseTutorial,
  PokerToolTipModal,
  PokerTableTutorialAnimations,
  PokerModalTableInfo,
  PokerTutorialFirstHandEndingModal,
  PokerTutorialSecondHandEndingModal,
  PokerModalTutorialPlayerDetails,
} from '../../poker-modals'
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
    reJoin: useRef<Blocks>(null),
    tourneyMessage: useRef<Blocks>(null),
    commonMessage: useRef<Blocks>(null),
    handStrengthMeter: useRef(null),
    handId: useRef(null),
    playerTutorialAction: useRef(null),
    narratorText: useRef(null),
    reviewHandRanking: useRef(null),
    closeTutorial: useRef(null),
    tooltip: useRef(null),
    tableTutorialAnimations: useRef(null),
    tutorialFirstHand: useRef(null),
    tutorialSecondHand: useRef(null),
    tableInfo: useRef<Blocks>(null),
    tutorialPlayerDetails: useRef(null)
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
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionRaise) && <PokerModalPlayerTutorialRaiseAction ref={modals.raiseAction} table={table} onCloseModal={showMainActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionAdvance) && <PokerModalPlayerAdvanceAction ref={modals.advanceAction} table={table} onCloseModal={hideAdvanceActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalCommon ref={modals.commonMessage} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalTableInfo ref={modals.tableInfo} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalReJoinTable) && <PokerModalRejoin ref={modals.reJoin} table={table} />}

      {(Device.isRelease || gameTableComponentsConfig.modalTourneyMessageModal) && <PokerModalTourneyMessage ref={modals.tourneyMessage} />}
      {(Device.isRelease || gameTableComponentsConfig.modalMeter) && <PokerModalHandStrengthMeter modals={modals} table={table} ref={modals.handStrengthMeter}/>}

      {(Device.isRelease || gameTableComponentsConfig.modalHandId) && !Device.isRelease && <PokerModalHandId ref={modals.handId}/>}

      {/* Tutorial specific modals */}
      {(Device.isRelease || gameTableComponentsConfig.modalUserTutorialAction) && <PokerModalPlayerActionTutorial ref={modals.playerTutorialAction} table={table} onRaisePress={showRaiseActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalNarratorText) && <PokerModalNarratorText ref={modals.narratorText}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalReviewHandRanking) && <PokerModalReviewHandRanking ref={modals.reviewHandRanking}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCloseTutorial) && <PokerModalCloseTutorial ref={modals.closeTutorial} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTooltip) && <PokerToolTipModal ref={modals.tooltip}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTableTutorialAnimations) && <PokerTableTutorialAnimations ref={modals.tableTutorialAnimations} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTutorialFirstHand) && <PokerTutorialFirstHandEndingModal ref={modals.tutorialFirstHand} table={table} modals={modals}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTutorialSecondHand) && <PokerTutorialSecondHandEndingModal ref={modals.tutorialSecondHand} table={table} modals={modals}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTutorialPlayerDetails) && <PokerModalTutorialPlayerDetails ref={modals.tutorialPlayerDetails} />}
    </>
  ), [])

  return {
    ...modals,
    hideAllActions,
    renderModals: () => cachedModals
  }
}
