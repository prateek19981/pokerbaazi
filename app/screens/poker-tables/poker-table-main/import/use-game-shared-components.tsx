import React, { MutableRefObject, useMemo, useRef } from 'react'

import { useStores } from '@models'
import { Device } from '@utils'

import {
  PokerModalChat,
  PokerModalCommon,
  PokerModalHandHistory,
  PokerModalLeaderboard,
  PokerModalLeaderboardRef,
  PokerModalMenu,
  PokerModalMiniTourney, PokerModalMissions,
  PokerModalPersonalisedTarget,
  PokerModalPlayerDetails,
  PokerModalRemoveChips,
  PokerModalSettings,
  PokerModalStats,
  PokerModalTableInfo,
  PokerModalTheme,
  PokerModalTopup,
} from '../../poker-modals'

import { TableTabs } from '../components/table-tabs/table-tabs'
import { TableTopUpButtonRef } from '../../poker-table-view/components/table-top-up-button/table-top-up-button'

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
  updateTotalPotAmount: (tableIndex: number, totalPotAmount: string, hidePot?: boolean) => void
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
  leaderboard: MutableRefObject<PokerModalLeaderboardRef>
  topUp: MutableRefObject<Modal>
  topUpButton: MutableRefObject<TableTopUpButtonRef[]>
  tabs: MutableRefObject<Tabs>
  desk: MutableRefObject<any>
  background: MutableRefObject<any>
  commonModal: MutableRefObject<any>
  commonModalTableInfo: MutableRefObject<any>
  buyIn: MutableRefObject<any>
  removeChips: MutableRefObject<any>
  personalisedTarget: MutableRefObject<any>
  missions: MutableRefObject<any>
}

export const useGameSharedComponents = function() {

  const store = useStores()
  const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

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
    topUpButton: useRef<TableTopUpButtonRef[]>(new Array(3).fill(null)),
    tabs: useRef<Tabs>(null),
    commonModal: useRef<Modal>(null),
    commonModalTableInfo: useRef<Modal>(null),
    buyIn: useRef<Modal>(null),
    desk: useRef(new Array(3).fill(null)),
    background: useRef(new Array(3).fill(null)),
    removeChips: useRef<Modal>(null),
    personalisedTarget: useRef<Modal>(null),
    missions: useRef<Modal>(null)
  }

  const modals = useMemo(() => (
    <>
      {(Device.isRelease || gameTableComponentsConfig.modalMissions) && <PokerModalMissions ref={componentsRef.missions}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalMenu) && <PokerModalMenu ref={componentsRef.menu} componentsRef={componentsRef} />}
      {(Device.isRelease || gameTableComponentsConfig.modalSettings) && <PokerModalSettings ref={componentsRef.settings} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTheme) && <PokerModalTheme ref={componentsRef.theme} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalPlayerDetails) && <PokerModalPlayerDetails ref={componentsRef.playerDetails} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalGameTableStats) && <PokerModalStats ref={componentsRef.stats} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalMiniTourney) && <PokerModalMiniTourney ref={componentsRef.miniTourney} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalHandHistory) && <PokerModalHandHistory ref={componentsRef.handHistory} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalChat) && <PokerModalChat ref={componentsRef.chat} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalChat) && <PokerModalLeaderboard ref={componentsRef.leaderboard} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTopUp) && <PokerModalTopup ref={componentsRef.topUp} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCommon) && <PokerModalCommon ref={componentsRef.commonModal}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalTableInfo ref={componentsRef.commonModalTableInfo} />}
      {(Device.isRelease || gameTableComponentsConfig.modalRemoveChips) && <PokerModalRemoveChips ref={componentsRef.removeChips}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalPersonalisedTarget) && <PokerModalPersonalisedTarget ref={componentsRef.personalisedTarget}/>}

    </>
  ), [])

  const tableTabs = (props) => <TableTabs ref={componentsRef.tabs} {...props}/>

  const hideAllModals = () => {
    componentsRef.missions?.current?.hide()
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
