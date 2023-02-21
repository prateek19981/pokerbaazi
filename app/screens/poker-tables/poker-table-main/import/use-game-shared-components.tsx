import React, { MutableRefObject, useMemo, useRef } from 'react'
import { config } from '@config'

import {
  PokerModalChat,
  PokerModalCommon,
  PokerModalHandHistory,
  PokerModalMenu,
  PokerModalMiniTourney,
  PokerModalPlayerDetails,
  PokerModalSettings,
  PokerModalStats,
  PokerModalTheme,
  PokerModalTopup,
  PokerModalRemoveChips,
  PokerModalPersonalisedTarget
} from '../../poker-modals'

import { TableTabs } from '../components/table-tabs/table-tabs'
import { PokerModalLeaderboard } from '../../poker-modals/poker-modal-leaderboard/poker-modal-leaderboard'

interface Modal {
  show: (arg1?, arg2?, arg3?) => void
  hide: () => void
  addMessage?: () => void
}

interface MenuModal{
  show: () => void
  hide: () => void
  exitZoomTable?: () => void
}

interface Tabs {
  onTabPress: (index: number) => void
  toggleTabTimer: (tableIndex: number, showTabTimer, duration?: number) => void
  showTabCards: (tableIndex: number, showCards: boolean, duration?: number) => void
  hideTabCards: (tableIndex: number, duration?: number) => void
  setTabTimer: (tableIndex: number, time: number|string) => void
  updateGameId: (tableIndex: number, gameId: number) => void
  updateTotalPotAmount: (tableIndex: number, totalPotAmount: number, hidePot?: boolean) => void
}

export interface SharedComponentsRef {
  menu: MutableRefObject<Modal & MenuModal>
  settings: MutableRefObject<Modal>
  theme: MutableRefObject<Modal>
  playerDetails: MutableRefObject<Modal>
  stats: MutableRefObject<Modal>
  miniTourney: MutableRefObject<Modal>
  handHistory: MutableRefObject<Modal>
  chat: MutableRefObject<Modal>
  leaderboard: MutableRefObject<Modal>
  topUp: MutableRefObject<Modal>
  tabs: MutableRefObject<Tabs>
  desk: MutableRefObject<any>
  background: MutableRefObject<any>
  commonModal: MutableRefObject<any>
  buyIn: MutableRefObject<any>
  removeChips: MutableRefObject<any>

  personalisedTarget: MutableRefObject<any>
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
    leaderboard: useRef<Modal>(null),
    topUp: useRef<Modal>(null),
    tabs: useRef<Tabs>(null),
    commonModal: useRef<Modal>(null),
    buyIn: useRef<Modal>(null),
    desk: useRef(new Array(3).fill(null)),
    background: useRef(new Array(3).fill(null)),
    removeChips: useRef<Modal>(null),
    personalisedTarget: useRef<Modal>(null)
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
      {config.ENABLED_MODALS.pokerModalLeaderboard && <PokerModalLeaderboard ref={componentsRef.leaderboard} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.pokerModalTopUp && <PokerModalTopup ref={componentsRef.topUp} componentsRef={componentsRef}/>}
      {config.ENABLED_MODALS.commonModal && <PokerModalCommon ref={componentsRef.commonModal}/>}
      {config.ENABLED_MODALS.removeChips && <PokerModalRemoveChips ref={componentsRef.removeChips}/>}
      {config.ENABLED_MODALS.personalisedTarget && <PokerModalPersonalisedTarget ref={componentsRef.personalisedTarget}/>}

    </>
  ), [])

  const tableTabs = (props) => <TableTabs ref={componentsRef.tabs} {...props}/>

  const hideAllModals = () => {
    componentsRef.menu?.current?.hide()
    componentsRef.settings?.current?.hide()
    componentsRef.theme?.current?.hide()
    componentsRef.playerDetails?.current?.hide()
    componentsRef.stats?.current?.hide()
    componentsRef.miniTourney?.current?.hide()
    componentsRef.handHistory?.current?.hide()
    componentsRef.chat?.current?.hide()
    componentsRef.topUp?.current?.hide()
    componentsRef.removeChips?.current?.hide()
    componentsRef.personalisedTarget?.current?.hide()
  }

  return {
    componentsRef,
    modals,
    tableTabs,
    hideAllModals
  }
}
