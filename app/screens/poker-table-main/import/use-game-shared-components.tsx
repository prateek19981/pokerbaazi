import React, { useMemo, useRef, MutableRefObject } from 'react'
import { config } from '@config'
import { PokerModalMenu } from '../../poker-modal-menu/poker-modal-menu'
import { PokerModalSettings } from '../../poker-modal-settings/poker-modal-settings'
import { PokerModalTheme } from '../../poker-modal-theme/poker-modal-theme'
import { PokerModalStats } from '../../poker-modal-stats/poker-modal-stats'
import { PokerModalChat } from '../../poker-modal-chat/poker-modal-chat'
import { PokerModalBuyIn } from '../../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalTopup } from '../../poker-modal-topup/poker-modal-topup'
import { PokerModalHandHistory } from '../../poker-modal-hand-history/poker-modal-hand-history'
import { PokerModalPlayerDetails } from '../../poker-modal-player-details/poker-modal-player-details'
import { PokerModalMiniTourney } from '../../poker-modal-mini-tourney/poker-modal-mini-tourney'
import { TableTabs } from '../components/table-tabs/table-tabs'
import { PokerModalCommon } from '../../../screens/poker-modal-common/poker-modal-common'

interface Modal {
  show: (arg1?, arg2?, arg3?) => void
  hide: () => void
  addMessage?: (arg1) => void
}

interface Tabs {
  toggleTabTimer: (tableIndex: number, showTabTimer, duration?: number) => void
  showTabCards: (tableIndex: number, showCards: boolean, duration?: number) => void
  hideTabCards: (tableIndex: number, duration?: number) => void
  setTabTimer: (tableIndex: number, time: number|string) => void
}

export interface SharedComponentsRef {
  menu: MutableRefObject<Modal>
  settings: MutableRefObject<Modal>
  theme: MutableRefObject<Modal>
  playerDetails: MutableRefObject<Modal>
  stats: MutableRefObject<Modal>
  miniTourney: MutableRefObject<Modal>
  handHistory: MutableRefObject<Modal>
  chat: MutableRefObject<Modal>
  buyIn: MutableRefObject<Modal>
  topUp: MutableRefObject<Modal>
  tabs: MutableRefObject<Tabs>
  desk: MutableRefObject<any>
  background: MutableRefObject<any>
  commonModal: MutableRefObject<any>
}

export const useGameSharedComponents = function() {

  const componentsRef = {
    menu: useRef<Modal>(null),
    settings: useRef<Modal>(null),
    theme: useRef<Modal>(null),
    playerDetails: useRef<Modal>(null),
    stats: useRef<Modal>(null),
    miniTourney: useRef<Modal>(null),
    handHistory: useRef<Modal>(null),
    chat: useRef<Modal>(null),
    buyIn: useRef<Modal>(null),
    topUp: useRef<Modal>(null),
    tabs: useRef<Tabs>(null),
    desk: useRef(new Array(3).map((_, i) => null)),
    background: useRef(new Array(3).map((_, i) => null)),
    commonModal: useRef<Modal>(null)
  }

  const modals = useMemo(() => (
    <>
      {config.ENABLED_MODALS.pokerModalMenu && <PokerModalMenu ref={componentsRef.menu} componentsRef={componentsRef} />}
      {config.ENABLED_MODALS.pokerModalSettings && <PokerModalSettings ref={componentsRef.settings} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalTheme && <PokerModalTheme ref={componentsRef.theme} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalPlayerDetails && <PokerModalPlayerDetails ref={componentsRef.playerDetails} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalGameTableStats && <PokerModalStats ref={componentsRef.stats} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalMiniTourney && <PokerModalMiniTourney ref={componentsRef.miniTourney} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalHandHistory && <PokerModalHandHistory ref={componentsRef.handHistory} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalChat && <PokerModalChat ref={componentsRef.chat} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalBuyIn && <PokerModalBuyIn ref={componentsRef.buyIn} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalTopup && <PokerModalTopup ref={componentsRef.topUp} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.commonModal && <PokerModalCommon ref={componentsRef.commonModal}/>}
    </>
  ), [])

  const tableTabs = (props) => <TableTabs ref={componentsRef.tabs} {...props}/>

  const hideAllModals = () => {
    componentsRef.menu.current && componentsRef.menu.current.hide()
    componentsRef.settings.current && componentsRef.settings.current.hide()
    componentsRef.theme.current && componentsRef.theme.current.hide()
    componentsRef.playerDetails.current && componentsRef.playerDetails.current.hide()
    componentsRef.stats.current && componentsRef.stats.current.hide()
    componentsRef.miniTourney.current && componentsRef.miniTourney.current.hide()
    componentsRef.handHistory.current && componentsRef.handHistory.current.hide()
    componentsRef.chat.current && componentsRef.chat.current.hide()
    componentsRef.buyIn.current && componentsRef.buyIn.current.hide()
    componentsRef.topUp.current && componentsRef.topUp.current.hide()
  }

  return {
    componentsRef,
    modals,
    tableTabs,
    hideAllModals
  }
}
