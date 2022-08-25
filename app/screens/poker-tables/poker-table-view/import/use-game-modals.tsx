import React, { useMemo, useRef } from 'react'
import { Keyboard } from 'react-native'

import { config } from '@config'

import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

import {
  PokerModalPlayerAction,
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
  // PokerModalRemoveChips
} from '../../poker-modals'
import { ZoomModalBuyIn } from '../../../home-cash-games/components/zoom-modal-buy-in/zoom-modal-buy-in'
import { Device } from '@baazi-games/rn-utils-device'
import { LOBBY_ID } from '@constants'

interface Blocks {
  show: (...args) => void
  hide: (...args) => void
  setData: (...args) => void
}

export const useGameModals = function(table: PokerTableView, sharedComponents: SharedComponentsRef) {

  const isTourney =
    table?.lobbyId !== LOBBY_ID.CASH_GAME &&
    table?.lobbyId !== LOBBY_ID.ZOOM_GAME &&
    table?.lobbyId !== LOBBY_ID.ALL_IN_OR_FOLD
  const isZoom = table?.lobbyId === LOBBY_ID.ZOOM_GAME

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
    removeChips: useRef(null),
  }

  const showRaiseActions = useRef(() => {
    modals.raiseAction?.current?.show()
    modals.playerAction?.current?.hide()
  }).current

  const showMainActions = useRef(() => {
    modals.playerAction?.current?.show()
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
  }).current

  const cachedModals = useMemo(() => (
    <>
      {config.ENABLED_MODALS.userActionMain && <PokerModalPlayerAction ref={modals.playerAction} table={table} onRaisePress={showRaiseActions} />}
      {config.ENABLED_MODALS.userActionRaise && <PokerModalPlayerRaiseAction ref={modals.raiseAction} table={table} onCloseModal={showMainActions} isTourney={isTourney} />}
      {config.ENABLED_MODALS.userActionAdvance && <PokerModalPlayerAdvanceAction ref={modals.advanceAction} table={table} onCloseModal={hideAdvanceActions} />}
      {config.ENABLED_MODALS.commonModal && <PokerModalCommon ref={modals.commonMessage} table={table} />}
      {config.ENABLED_MODALS.reJoinTable && <PokerModalRejoin ref={modals.reJoin} table={table} />}
      {config.ENABLED_MODALS.findingOpponents && isZoom && <PokerModalFindingOpponents ref={modals.findingOpponents} />}
      {config.ENABLED_MODALS.zoomModalBuyIn && isZoom && <ZoomModalBuyIn ref={modals.zoomBuyIn}/>}

      {config.ENABLED_MODALS.userPostBlinds && !isTourney && !isZoom && <PokerModalPlayerPostBlinds ref={modals.postBlinds} table={table} />}
      {config.ENABLED_MODALS.joinWaitingList && !isTourney && !isZoom && <PokerModalJoinWaitingList ref={modals.joinWaitingList} table={table} />}
      {config.ENABLED_MODALS.pokerModalBuyIn && !isTourney && !isZoom && <PokerModalBuyIn ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>}

      {config.ENABLED_MODALS.dealAction && isTourney && <PokerModalDealMessage ref={modals.dealMessage}/>}
      {config.ENABLED_MODALS.dealAction && isTourney && <PokerModalDealAction ref={modals.dealAction} table={table}/>}
      {config.ENABLED_MODALS.pokerModalDeal && isTourney && <PokerModalDeal ref={modals.deal} table={table} modals={modals}/>}
      {config.ENABLED_MODALS.tourneyBreak && isTourney && <PokerModalTourneyBreak ref={modals.tourneyBreak}/>}
      {config.ENABLED_MODALS.addOnModal && isTourney && <PokerModalAddon ref={modals.addOn} table={table}/>}
      {config.ENABLED_MODALS.winnerModal && isTourney && <PokerModalWinner ref={modals.bounty} />}
      {config.ENABLED_MODALS.reBuyModal && isTourney && <PokerModalRebuy ref={modals.rebuy} table={table}/>}
      {config.ENABLED_MODALS.tourneyAddOnAction && isTourney && <PokerModalAddOnAction ref={modals.addOnAction} table={table} />}
      {config.ENABLED_MODALS.tourneyMessageModal && <PokerModalTourneyMessage ref={modals.tourneyMessage} />}
      {config.ENABLED_MODALS.pokerModalMeter && <PokerModalHandStrengthMeter ref={modals.handStrengthMeter}/>}
      {config.ENABLED_MODALS.handId && !Device.isRelease && <PokerModalHandId ref={modals.handId}/>}
      {config.ENABLED_MODALS.pokerModalRemoveChips && <PokerModalRemoveChips ref={modals.removeChips}/>}
    </>
  ), [])

  return {
    ...modals,
    hideAllActions,
    renderModals: () => cachedModals
  }
}
