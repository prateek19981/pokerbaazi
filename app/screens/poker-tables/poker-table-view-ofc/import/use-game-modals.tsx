import React, { useMemo, useRef } from 'react'
import { PokerTableViewOFC } from '../../../../models/poker-tables/poker-table-view-ofc'
import { PokerModalCommon, PokerModalCommonRef } from '../../poker-modals'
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

export interface GameModals {
  buyIn: React.MutableRefObject<ModalBuyInOFCRef>
  joinWaitingList: React.MutableRefObject<ModalJoinWaitingListOFCRef>
  startFantasy: React.MutableRefObject<ModalStartFantasyOFCRef>
  commonMessage: React.MutableRefObject<PokerModalCommonRef>
  info: React.MutableRefObject<ModalInfoOFCRef>
}

export const useGameModals = function(table: PokerTableViewOFC, sharedComponents: SharedComponentsRef) {
  const modals: GameModals = {
    buyIn: useRef(null),
    joinWaitingList: useRef(null),
    startFantasy: useRef(null),
    commonMessage: useRef<PokerModalCommonRef>(null),
    info: useRef(null)
  }

  const cachedModals = useMemo(() => (
    <>
      <ModalBuyInOFC ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>
      {/* TODO: Waiting list to be enabled in the second phase */}
      {/* <ModalJoinWaitingListOFC ref={modals.joinWaitingList} table={table} /> */}
      <ModalStartFantasyOFC ref={modals.startFantasy} />
      <PokerModalCommon ref={modals.commonMessage} />
      <ModalInfoOFC ref={modals.info}/>
    </>
  ), [])

  return {
    ...modals,
    renderModals: () => cachedModals
  }
}
