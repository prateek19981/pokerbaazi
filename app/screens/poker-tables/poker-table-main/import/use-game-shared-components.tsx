import React, { RefObject, useMemo, useRef } from 'react'

import { useStores } from '@models'
import { Device } from '@utils'

import {
  PokerModalChat,
  PokerModalCommon,
  PokerModalHandHistory,
  PokerModalLeaderboard,
  PokerModalLeaderboardRef,
  PokerModalMenu,
  PokerModalMiniTourney,
  PokerModalMissions,
  PokerModalPersonalisedTarget,
  PokerModalSettings,
  PokerModalStats,
  PokerModalSplashStats,
  PokerModalSplashStatsRef,
  PokerModalTableInfo,
  PokerModalTableInfoRef,
  PokerModalTheme,
  PokerModalTopup,
  PokerModalUserInfo,
  PokerModalUserInfoRef,
  PokerModalTransferWinnings
} from '../../poker-modals'

import { TableTopUpButtonRef } from '../../poker-table-view/components/table-top-up-button/table-top-up-button'
import { TableTabsRef } from '../components/table-tabs/table-tabs'
import { ModalHandHistoryOFC, ModalHandHistoryOFCRef, ModalMenuOFC, ModalRulesOFC, ModalStatsOFC } from '../../poker-table-view-ofc/modals'
import { ICustomImageXFadeRef } from '../../poker-table-view/components/custom-image-xfade'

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

interface MenuModalOFC{
  show: () => void
  hide: () => void
}

export interface SharedComponentsRef {
  menu: RefObject<Modal & MenuModal>
  settings: RefObject<Modal>
  theme: RefObject<Modal>
  playerDetails: RefObject<Modal>
  userInfo: RefObject<PokerModalUserInfoRef>
  stats: RefObject<Modal>
  splashStats: RefObject<PokerModalSplashStatsRef>
  miniTourney: RefObject<Modal>
  handHistory: RefObject<Modal>
  chat: RefObject<Modal>
  leaderboard: RefObject<PokerModalLeaderboardRef>
  topUp: RefObject<Modal>
  topUpButton: RefObject<TableTopUpButtonRef[]>
  tableTabs: RefObject<TableTabsRef>
  desk: RefObject<ICustomImageXFadeRef[]>
  background: RefObject<ICustomImageXFadeRef[]>
  commonModal: RefObject<any>
  commonModalTableInfo: RefObject<PokerModalTableInfoRef>
  buyIn: RefObject<any>
  personalisedTarget: RefObject<any>
  missions: RefObject<any>
  ofcStats: RefObject<Modal>
  ofcMenu: RefObject<MenuModalOFC>
  ofcRules: RefObject<Modal>
  ofcHandHistory: RefObject<ModalHandHistoryOFCRef>
  transferWinnings: RefObject<Modal>
}

export const useGameSharedComponents = function() {

  const store = useStores()
  const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

  const componentsRef: SharedComponentsRef = {
    menu: useRef<Modal & MenuModal>(null),
    settings: useRef<Modal>(null),
    theme: useRef<Modal>(null),
    playerDetails: useRef<Modal>(null),
    userInfo: useRef<PokerModalUserInfoRef>(null),
    stats: useRef<Modal>(null),
    splashStats: useRef<Modal>(null),
    miniTourney: useRef<Modal>(null),
    handHistory: useRef<Modal>(null),
    chat: useRef<Modal>(null),
    leaderboard: useRef<Modal>(null),
    topUp: useRef<Modal>(null),
    topUpButton: useRef<TableTopUpButtonRef[]>(new Array(3).fill(null)),
    tableTabs: useRef<TableTabsRef>(null),
    commonModal: useRef<Modal>(null),
    commonModalTableInfo: useRef<PokerModalTableInfoRef>(null),
    buyIn: useRef<Modal>(null),
    desk: useRef<ICustomImageXFadeRef[]>(new Array(3).fill(null)),
    background: useRef<ICustomImageXFadeRef[]>(new Array(3).fill(null)),
    personalisedTarget: useRef<Modal>(null),
    missions: useRef<Modal>(null),
    ofcStats: useRef<Modal>(null),
    ofcMenu: useRef<MenuModalOFC>(null),
    ofcRules: useRef<Modal>(null),
    ofcHandHistory: useRef<ModalHandHistoryOFCRef>(null),
    transferWinnings: useRef<Modal>(null),
  }

  const modals = useMemo(() => (
    <>
      {(Device.isRelease || gameTableComponentsConfig.modalMissions) && <PokerModalMissions ref={componentsRef.missions}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalMenu) && <PokerModalMenu ref={componentsRef.menu} componentsRef={componentsRef} />}
      {(Device.isRelease || gameTableComponentsConfig.modalSettings) && <PokerModalSettings ref={componentsRef.settings} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTransferWinnings) && <PokerModalTransferWinnings ref={componentsRef.transferWinnings} componentsRef={componentsRef} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTheme) && <PokerModalTheme ref={componentsRef.theme} componentsRef={componentsRef}/>}
      {/* {(Device.isRelease || gameTableComponentsConfig.modalPlayerDetails) && <PokerModalPlayerDetails ref={componentsRef.playerDetails} componentsRef={componentsRef}/>} */}
      {(Device.isRelease || gameTableComponentsConfig.modalUserInfo) && <PokerModalUserInfo ref={componentsRef.userInfo} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalGameTableStats) && <PokerModalStats ref={componentsRef.stats} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalGameTableSplashStats) && <PokerModalSplashStats ref={componentsRef.splashStats} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalMiniTourney) && <PokerModalMiniTourney ref={componentsRef.miniTourney} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalHandHistory) && <PokerModalHandHistory ref={componentsRef.handHistory} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalChat) && <PokerModalChat ref={componentsRef.chat} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalChat) && <PokerModalLeaderboard ref={componentsRef.leaderboard} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTopUp) && <PokerModalTopup ref={componentsRef.topUp} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCommon) && <PokerModalCommon ref={componentsRef.commonModal}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalTableInfo ref={componentsRef.commonModalTableInfo} />}
      {(Device.isRelease || gameTableComponentsConfig.modalPersonalisedTarget) && <PokerModalPersonalisedTarget ref={componentsRef.personalisedTarget}/>}

      {/* OFC specific Modals */}
      {(Device.isRelease || gameTableComponentsConfig.ofcStats) && <ModalStatsOFC ref={componentsRef.ofcStats} />}
      {(Device.isRelease || gameTableComponentsConfig.ofcModalMenu) && <ModalMenuOFC ref={componentsRef.ofcMenu} componentsRef={componentsRef} />}
      {(Device.isRelease || gameTableComponentsConfig.ofcRules) && <ModalRulesOFC ref={componentsRef.ofcRules} />}
      {(Device.isRelease || gameTableComponentsConfig.ofcHandHistory) && <ModalHandHistoryOFC ref={componentsRef.ofcHandHistory} />}

    </>
  ), [])

  const hideAllModals = useRef(() => {
    componentsRef.missions?.current?.hide()
    componentsRef.menu?.current?.hide()
    componentsRef.settings?.current?.hide()
    componentsRef.theme?.current?.hide()
    // componentsRef.playerDetails?.current?.hide()
    componentsRef.userInfo?.current?.hide()
    componentsRef.stats?.current?.hide()
    componentsRef.splashStats?.current?.hide()
    componentsRef.miniTourney?.current?.hide()
    componentsRef.handHistory?.current?.hide()
    componentsRef.chat?.current?.hide()
    componentsRef.topUp?.current?.hide()
    componentsRef.personalisedTarget?.current?.hide()
    componentsRef.ofcStats?.current?.hide()
    componentsRef.ofcMenu?.current?.hide()
    componentsRef.ofcRules?.current?.hide()
    componentsRef.ofcHandHistory?.current?.hide()
    componentsRef.transferWinnings?.current?.hide()
  }).current

  return {
    componentsRef,
    modals,
    hideAllModals
  }
}
