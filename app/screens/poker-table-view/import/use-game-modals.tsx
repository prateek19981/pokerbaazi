import React, { useMemo, useRef } from 'react'
import { useStores } from '@models'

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
import { PokerModalWinner } from '../../poker-modal-winner/poker-modal-winner'
import { PokerModalTourneyMessage } from '../../poker-modal-tourney-message/poker-modal-tourney-message'
import { PokerModalAddOnAction } from '../../poker-modal-addon-action/poker-modal-add-on-action'
import { PokerModalBuyIn } from '../../poker-modal-buy-in/poker-modal-buy-in'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { config } from '@config'
import { Keyboard } from 'react-native'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { Sentry } from '@services'
import { PokerModalDealAction } from '../../poker-modal-deal-action/poker-modal-deal-action'
import { PokerModalDeal } from '../../poker-modal-deal/poker-modal-deal'
import { PokerModalDealMessage } from '../../poker-modal-deal-message/poker-modal-deal-message'
import { PokerModalHandStrengthMeter } from '../../poker-modal-hand-strength-meter/poker-modal-hand-strength-meter'

interface Blocks {
  show: (...args) => void
  hide: (...args) => void
  setData: (...args) => void
}

export const useGameModals = function(table: PokerTableView, sharedComponents: SharedComponentsRef) {
  const store = useStores()

  const isTourney = table?.lobbyId !== 1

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
    handStrengthMeter: useRef(null)
  }

  const showRaiseActions = useRef(() => {
    modals.raiseAction.current && modals.raiseAction.current.show()
    modals.playerAction.current && modals.playerAction.current.hide()
  }).current

  const showMainActions = useRef(() => {
    modals.playerAction.current && modals.playerAction.current.show()
    modals.raiseAction.current && modals.raiseAction.current.hide()
    Keyboard.dismiss()
  }).current

  const hideAdvanceActions = useRef(() => {
    if (!modals?.advanceAction?.current) {
      Sentry.log(`Screen: use-game-modals, method: hideAdvanceActions, ref: modals.advanceAction.current, refValue: ${modals}`)
    }
    modals?.advanceAction?.current && modals.advanceAction.current.hide()
  }).current

  const testUserTurnModal = useRef(() => {
    modals.playerAction.current && modals.playerAction.current.setData({ fold: true, callAmount: 100, raise: true })
    modals.raiseAction.current && modals.raiseAction.current.setData({ callAmount: 100, raise: { min: 100, max: 1000 } })
    showMainActions()
  }).current
  const testBuyInModal = useRef(() => store.PokerTables.setShowBuyIn({ isVisible: true, seatId: 0 })).current

  const cachedModals = useMemo(() => (
    <>
      {config.ENABLED_MODALS.userActionMain && <PokerModalPlayerAction ref={modals.playerAction} table={table} onRaisePress={showRaiseActions} />}
      {config.ENABLED_MODALS.userActionRaise && <PokerModalPlayerRaiseAction ref={modals.raiseAction} table={table} onCloseModal={showMainActions} />}
      {config.ENABLED_MODALS.userActionAdvance && <PokerModalPlayerAdvanceAction ref={modals.advanceAction} table={table} onCloseModal={hideAdvanceActions} />}
      {config.ENABLED_MODALS.commonModal && <PokerModalCommon ref={modals.commonMessage} table={table} />}
      {config.ENABLED_MODALS.reJoinTable && <PokerModalRejoin ref={modals.reJoin} table={table} />}

      {config.ENABLED_MODALS.userPostBlinds && !isTourney && <PokerModalPlayerPostBlinds ref={modals.postBlinds} table={table} />}
      {config.ENABLED_MODALS.joinWaitingList && !isTourney && <PokerModalJoinWaitingList ref={modals.joinWaitingList} table={table} />}
      {config.ENABLED_MODALS.pokerModalBuyIn && !isTourney && <PokerModalBuyIn ref={modals.buyIn} table={table} sharedComponents={sharedComponents}/>}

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
    </>
  ), [])

  return {
    ...modals,
    testBuyInModal,
    testUserTurnModal,
    renderModals: () => cachedModals
  }
}
