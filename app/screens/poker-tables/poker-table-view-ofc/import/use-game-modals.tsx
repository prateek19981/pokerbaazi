import React, { RefObject, useMemo, useRef } from 'react'
import { PokerTableViewOFC } from '../../../../models/poker-tables/poker-table-view-ofc'
import { PokerModalCommon, PokerModalCommonRef, PokerModalFestivities, PokerModalFestivitiesRef } from '../../poker-modals'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import {
  ModalBuyInOFC,
  ModalBuyInOFCRef,
  ModalInfoOFCRef,
  ModalJoinWaitingListOFCRef,
  ModalInfoOFC,
  ModalStartFantasyOFC,
  ModalStartFantasyOFCRef
} from '../modals'
import { useStores } from '@models'
import { PokerModalAicPowerUpRef, PokerModalPowerUp } from '../../poker-modals/poker-modal-power-up'

export interface GameModals {
  buyIn: RefObject<ModalBuyInOFCRef>
  joinWaitingList: RefObject<ModalJoinWaitingListOFCRef>
  startFantasy: RefObject<ModalStartFantasyOFCRef>
  commonMessage: RefObject<PokerModalCommonRef>
  info: RefObject<ModalInfoOFCRef>
  festivities: RefObject<PokerModalFestivitiesRef>
  aicPowerUp: RefObject<PokerModalAicPowerUpRef>
}

export const useGameModals = function(table: PokerTableViewOFC, sharedComponents: SharedComponentsRef) {
  const store = useStores()
  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig ?? {}

  const modals: GameModals = {
    buyIn: useRef(null),
    joinWaitingList: useRef(null),
    startFantasy: useRef(null),
    commonMessage: useRef<PokerModalCommonRef>(null),
    info: useRef(null),
    festivities: useRef<PokerModalFestivitiesRef>(null),
    aicPowerUp: useRef<PokerModalAicPowerUpRef>(null)
  }

  const cachedModals = useMemo(() => (
    <>
      <ModalBuyInOFC ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>
      {/* TODO: Waiting list to be enabled in the second phase */}
      {/* <ModalJoinWaitingListOFC ref={modals.joinWaitingList} table={table} /> */}
      <ModalStartFantasyOFC ref={modals.startFantasy} />
      <PokerModalCommon ref={modals.commonMessage} />
      <ModalInfoOFC ref={modals.info}/>
      <PokerModalPowerUp ref={modals.aicPowerUp} table={table} />
      {areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(table.lobbyId) && <PokerModalFestivities ref={modals.festivities} />}
    </>
  ), [])

  return {
    ...modals,
    renderModals: () => cachedModals
  }
}
