import React, { JSX, RefObject, useMemo, useRef } from 'react'
import { Keyboard } from 'react-native'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new.ts'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

import {
  IPokerModalRebuyNewRef,
  PokerModalAddon,
  PokerModalAddOnAction,
  PokerModalBombPot,
  PokerModalBombPotRef,
  PokerModalBuyIn,
  PokerModalCommon,
  PokerModalDeal,
  PokerModalDealNew,
  PokerModalDealNewRef,
  PokerModalDealAction,
  PokerModalDealActionNew,
  PokerModalDealActionNewRef,
  PokerModalDealMessage,
  PokerModalDealMessageNewRef,
  PokerModalFindingOpponents,
  PokerModalFindingOpponentsRef,
  PokerModalGameInfo,
  PokerModalGameInfoRef,
  PokerModalGameMessage,
  PokerModalGameMessageRef,
  PokerModalHandStrength,
  PokerModalHandStrengthMeter,
  PokerModalHandStrengthRef,
  PokerModalJoinWaitingList,
  PokerModalPlayerAction,
  PokerModalPlayerAdvanceAction,
  PokerModalPlayerPostBlinds,
  PokerModalPlayerRaiseAction,
  PokerModalRabbit,
  PokerModalRabbitRef,
  PokerModalRebuy,
  PokerModalRebuyNew,
  PokerModalRejoin,
  PokerModalRemoveChips,
  PokerModalRemoveChipsRef,
  PokerModalStraddle,
  PokerModalStraddleRef,
  PokerModalTourneyBreak,
  PokerModalTourneyBreakNew,
  PokerModalTourneyBreakNewRef,
  PokerModalTourneyMessage,
  PokerModalTourneyMessageV2,
  PokerModalTourneyMessageRef,
  PokerModalTrophyInfoRef,
  PokerModalWinnerPopup,
  PokerModalWinnerPopupRef,
  PokerModalFestivities,
  PokerModalFestivitiesRef,
  PokerModalInteractiveAction,
  PokerModalRitBadge,
  PokerModalInteractiveMessage,
  PokerModalInteractiveMessageRef,
  InteractiveActionRef,
  RitAnimationRef,
  PokerModalDealMessageNew,
  PokerModalTourneyBubbleRef,
  PokerModalTourneyBubble,
  PokerModalWinnerPopupNew,
  PokerModalWinnerPopupNewRef,
  PokerModalTourneyStatistics,
  IPokerModalTourneyStatisticsRef,
  PokerModalITMAnimation,
  IPokerModalITMAnimationRef,
  PokerModalBubbleAnimation,
  IPokerModalBubbleAnimationRef,
  IPokerModalFTAnimationRef,
  PokerModalFTAnimation
} from '../../poker-modals'
import { Device, getGameListType, PLOTLINE_EVENTS, trackPlotlineEvent } from '@utils'
import { PokerTableType, useStores } from '@models'
import { GameVariants } from '@constants'
import { ModalHandStrengthMeterRef } from '../../poker-modals/poker-modal-hand-strength-meter/poker-modal-hand-strength-meter.props'
import { PokerModalAicPowerUpRef, PokerModalPowerUp } from '../../poker-modals/poker-modal-power-up'
import { PlayerPoints } from './use-game-points'

export interface Blocks {
  show: (...args) => void
  hide: (...args) => void
  setData: (...args) => void
}

export interface Modals {
  playerAction: RefObject<Blocks>
  raiseAction: RefObject<Blocks>
  advanceAction: RefObject<Blocks>
  addOnAction: RefObject<Blocks>
  addOn: RefObject<Blocks>
  rebuy: RefObject<Blocks>
  rebuyNew: RefObject<IPokerModalRebuyNewRef>
  reJoin: RefObject<Blocks>
  joinWaitingList: RefObject<Blocks>
  postBlinds: RefObject<Blocks>
  tourneyBreak: RefObject<Blocks>
  tourneyBreakNew: RefObject<PokerModalTourneyBreakNewRef>
  tourneyStatistics: RefObject<IPokerModalTourneyStatisticsRef>
  commonMessage: RefObject<Blocks>
  buyIn: RefObject<Blocks>
  dealAction: RefObject<Blocks>
  dealActionNew: RefObject<PokerModalDealActionNewRef>
  deal: RefObject<Blocks>
  dealNew: RefObject<PokerModalDealNewRef>
  dealMessage: RefObject<Blocks>
  dealMessageNew: RefObject<PokerModalDealMessageNewRef>
  handStrengthMeter: RefObject<ModalHandStrengthMeterRef>
  handStrength: RefObject<PokerModalHandStrengthRef>
  gameInfo: RefObject<PokerModalGameInfoRef>
  straddle: RefObject<PokerModalStraddleRef>
  rabbit: RefObject<PokerModalRabbitRef>
  winnerPopup: RefObject<PokerModalWinnerPopupRef>
  winnerPopupNew: RefObject<PokerModalWinnerPopupNewRef>
  removeChips: RefObject<PokerModalRemoveChipsRef>
  festivities: RefObject<PokerModalFestivitiesRef>
  aicPowerUp: RefObject<PokerModalAicPowerUpRef>
  gameMessage: RefObject<PokerModalGameMessageRef>
  tourneyMessage: RefObject<PokerModalTourneyMessageRef>
  tourneyBubble: RefObject<PokerModalTourneyBubbleRef>
  findingOpponents: RefObject<PokerModalFindingOpponentsRef>
  bombPot: RefObject<PokerModalBombPotRef>
  trophyInfo: RefObject<PokerModalTrophyInfoRef>
  ritBadge: RefObject<RitAnimationRef>
  interactiveActionButton: RefObject<InteractiveActionRef>
  interactiveMessage: RefObject<PokerModalInteractiveMessageRef>
  itmAnimation: RefObject<IPokerModalITMAnimationRef>
  bubbleAnimation: RefObject<IPokerModalBubbleAnimationRef>
  ftAnimation: RefObject<IPokerModalFTAnimationRef>
}

export interface IuseGameModals extends Modals {
  hideAllActions: () => void
  renderModals: () => JSX.Element
}

export const useGameModals = function(table: PokerTableType, points: PlayerPoints, sharedComponents: SharedComponentsRef, handleJoinSimilarTable = (): null => null): IuseGameModals {
  const store = useStores()
  const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig
  const { showDebugInfo } = store.DebuggerStore
  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig ?? {}
  const PokerModalTourneyMessageComponent = table?.newGameEngine ? PokerModalTourneyMessageV2 : PokerModalTourneyMessage

  const modals: Modals = {
    playerAction: useRef<Blocks>(null),
    raiseAction: useRef<Blocks>(null),
    advanceAction: useRef<Blocks>(null),
    addOnAction: useRef<Blocks>(null),
    addOn: useRef<Blocks>(null),
    rebuy: useRef<Blocks>(null),
    rebuyNew: useRef<IPokerModalRebuyNewRef>(null),
    reJoin: useRef<Blocks>(null),
    joinWaitingList: useRef<Blocks>(null),
    postBlinds: useRef<Blocks>(null),
    tourneyBreak: useRef<Blocks>(null),
    tourneyBreakNew: useRef<PokerModalTourneyBreakNewRef>(null),
    tourneyStatistics: useRef<IPokerModalTourneyStatisticsRef>(null),
    commonMessage: useRef<Blocks>(null),
    buyIn: useRef<Blocks>(null),
    dealAction: useRef<Blocks>(null),
    dealActionNew: useRef<PokerModalDealActionNewRef>(null),
    deal: useRef<Blocks>(null),
    dealNew: useRef<PokerModalDealNewRef>(null),
    dealMessage: useRef<Blocks>(null),
    dealMessageNew: useRef<PokerModalDealMessageNewRef>(null),
    handStrengthMeter: useRef<ModalHandStrengthMeterRef>(null),
    handStrength: useRef<PokerModalHandStrengthRef>(null),
    gameInfo: useRef<PokerModalGameInfoRef>(null),
    straddle: useRef<PokerModalStraddleRef>(null),
    rabbit: useRef<PokerModalRabbitRef>(null),
    winnerPopup: useRef<PokerModalWinnerPopupRef>(null),
    winnerPopupNew: useRef<PokerModalWinnerPopupNewRef>(null),
    removeChips: useRef<PokerModalRemoveChipsRef>(null),
    festivities: useRef<PokerModalFestivitiesRef>(null),
    aicPowerUp: useRef<PokerModalAicPowerUpRef>(null),
    gameMessage: useRef<PokerModalGameMessageRef>(null),
    tourneyMessage: useRef<PokerModalTourneyMessageRef>(null),
    tourneyBubble: useRef<PokerModalTourneyBubbleRef>(null),
    findingOpponents: useRef<PokerModalFindingOpponentsRef>(null),
    bombPot: useRef<PokerModalBombPotRef>(null),
    trophyInfo: useRef<PokerModalTrophyInfoRef>(null),
    ritBadge: useRef<RitAnimationRef>(null),
    interactiveActionButton: useRef<InteractiveActionRef>(null),
    interactiveMessage: useRef<PokerModalInteractiveMessageRef>(null),
    itmAnimation: useRef<IPokerModalITMAnimationRef>(null),
    bubbleAnimation: useRef<IPokerModalBubbleAnimationRef>(null),
    ftAnimation: useRef<IPokerModalFTAnimationRef>(null)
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

      {/** Modals on top */}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyBubbleModal) && table?.isTourney && <PokerModalTourneyBubble ref={modals.tourneyBubble} sharedComponents={sharedComponents} />}

      {/** Buttons around self player */}
      {(Device.isRelease || gameTableComponentsConfig.modalMeter) && (
        table.isTutorial
          ? <PokerModalHandStrengthMeter modals={modals} table={table} ref={modals.handStrengthMeter} />
          : <PokerModalHandStrength table={table} ref={modals.handStrength} />
      )}

      {/** Non-critical buttons in footer */}
      {(Device.isRelease || gameTableComponentsConfig.modalStraddleTable) && <PokerModalStraddle ref={modals.straddle} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalRabbitTable) && <PokerModalRabbit ref={modals.rabbit} table={table} />}

      {/** Modals in center of the table */}
      {(Device.isRelease || gameTableComponentsConfig.modalFindingOpponents) && table?.isZoom && <PokerModalFindingOpponents ref={modals.findingOpponents} />}
      {(Device.isRelease || gameTableComponentsConfig.modalBlocksGameMessage) && <PokerModalGameMessage ref={modals.gameMessage} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyMessageModal) && table?.isTourney && <PokerModalTourneyMessageComponent ref={modals.tourneyMessage} table={table as PokerTableViewNew} />}
      {(Device.isRelease || gameTableComponentsConfig.modalBlockBombPot) && table.newGameEngine && <PokerModalBombPot ref={modals.bombPot}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalRITBadge) && <PokerModalRitBadge ref={modals.ritBadge} />}
      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && !table.newGameEngine && <PokerModalDealMessage ref={modals.dealMessage} />}
      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && table.newGameEngine && <PokerModalDealMessageNew ref={modals.dealMessageNew} />}
      {(Device.isRelease || gameTableComponentsConfig.modalBlockBombPot) && table.newGameEngine && <PokerModalBombPot ref={modals.bombPot} />}
      {(Device.isRelease || gameTableComponentsConfig.interactiveMessage) && <PokerModalInteractiveMessage ref = {modals.interactiveMessage} />}

      {/** Buttons in footer */}
      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && !table.newGameEngine && <PokerModalDealAction ref={modals.dealAction} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalDealAction) && table.isTourney && table.newGameEngine && <PokerModalDealActionNew ref={modals.dealActionNew} modals={modals}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalUserPostBlinds) && !table.isTourney && !table.isZoom && <PokerModalPlayerPostBlinds ref={modals.postBlinds} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalJoinWaitingList) && !table.isTourney && !table.isZoom && <PokerModalJoinWaitingList ref={modals.joinWaitingList} buyInRef={modals.buyIn} table={table} handleJoinSimilarTable={handleJoinSimilarTable} />}
      {(Device.isRelease || gameTableComponentsConfig.modalReJoinTable) && <PokerModalRejoin ref={modals.reJoin} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyAddOnAction) && table.isTourney && <PokerModalAddOnAction ref={modals.addOnAction} table={table} />}

      {/** Critical buttons in footer */}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionAdvance) && <PokerModalPlayerAdvanceAction ref={modals.advanceAction} table={table} onCloseModal={hideAdvanceActions} />}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionMain) && <PokerModalPlayerAction ref={modals.playerAction} table={table} onRaisePress={showRaiseActions} sharedComponents={sharedComponents} />}
      {(Device.isRelease || gameTableComponentsConfig.modalUserActionRaise) && <PokerModalPlayerRaiseAction ref={modals.raiseAction} table={table} onCloseModal={showMainActions} />}
      {(Device.isRelease || gameTableComponentsConfig.interactiveActions) && <PokerModalInteractiveAction ref={modals.interactiveActionButton} table={table} />}

      {/** Modals */}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyBreak) && table.isTourney && !table.newGameEngine && <PokerModalTourneyBreak ref={modals.tourneyBreak} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyBreak) && table.isTourney && table.newGameEngine && <PokerModalTourneyBreakNew ref={modals.tourneyBreakNew} modals={modals} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTourneyStatistics) && table.isTourney && table.newGameEngine && <PokerModalTourneyStatistics ref={modals.tourneyStatistics} table={table as PokerTableViewNew} />}
      {(Device.isRelease || gameTableComponentsConfig.modalDeal) && table.isTourney && !table.newGameEngine && <PokerModalDeal ref={modals.deal} table={table} modals={modals}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalDeal) && table.isTourney && table.newGameEngine && <PokerModalDealNew ref={modals.dealNew} table={table as PokerTableViewNew} sharedComponents={sharedComponents} />}
      {(Device.isRelease || gameTableComponentsConfig.modalBuyIn) && !table.isTourney && !table.isZoom && <PokerModalBuyIn ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalReBuyModal) && !table.newGameEngine && table.isTourney && <PokerModalRebuy ref={modals.rebuy} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalReBuyModal) && table.newGameEngine && table.isTourney && <PokerModalRebuyNew ref={modals.rebuyNew} table={table}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalAddOnModal) && table.isTourney && <PokerModalAddon ref={modals.addOn} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalCommon ref={modals.commonMessage} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalWinnerPopup) && !table.newGameEngine && <PokerModalWinnerPopup ref={modals.winnerPopup} table={table} />}
      {(Device.isRelease || gameTableComponentsConfig.modalWinnerPopup) && table.newGameEngine && <PokerModalWinnerPopupNew ref={modals.winnerPopupNew} table={table} />}

      {/* Modal for offloading chips */}
      {(Device.isRelease || gameTableComponentsConfig.modalRemoveChips) && <PokerModalRemoveChips ref={modals.removeChips} table={table} />}

      {/* Festivities' modal */}
      {(Device.isRelease || gameTableComponentsConfig.modalFestivities) && areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(table.lobbyId) && <PokerModalFestivities ref={modals.festivities} />}

      {/** AIC power up modal */}
      {(Device.isRelease || gameTableComponentsConfig.modalAicPowerUp) && <PokerModalPowerUp ref={modals.aicPowerUp} table={table} />}

      {/** Tournament Experience Modals */}
      {(Device.isRelease || gameTableComponentsConfig.modalITMAnimation) && (table.newGameEngine && table.isTourney) && <PokerModalITMAnimation ref={modals.itmAnimation} table={table as PokerTableViewNew} points={points} />}
      {(Device.isRelease || gameTableComponentsConfig.modalBubbleAnimation) && (table.newGameEngine && table.isTourney) && <PokerModalBubbleAnimation ref={modals.bubbleAnimation} table={table as PokerTableViewNew} />}
      {(Device.isRelease || gameTableComponentsConfig.modalFTAnimation) && (table.newGameEngine && table.isTourney) && <PokerModalFTAnimation ref={modals.ftAnimation} table={table as PokerTableViewNew} />}
    </>
  ), [])

  return {
    ...modals,
    hideAllActions,
    renderModals: () => cachedModals
  }
}
