import React, { RefObject, useMemo, useRef, JSX } from 'react'
import { useStores } from '@models'
import { Device } from '@utils'

import {
  PokerModalChat,
  PokerModalCommon,
  PokerModalHandHistory,
  PokerModalLeaderboard,
  PokerModalLeaderboardRef,
  PokerModalMenu,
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
  PokerModalTransferWinnings,
  PokerModalCommonRef,
  PersonalisedTargetRef,
  SettingsRef,
  PokerModalThemeRef,
  MiniTourneyRef,
  PokerModalChatRef,
  PokerModalTopupRef,
  PokerModalMissionsRef,
  PokerModalTransferWinningsRef,
  PokerModalMiniTourneyWrapper,
  IPokerModalMiniTourneyV2Ref,
  PokerModalMiniTourneyV2,
  PokerModalTrophyInfo,
  PokerModalTrophyInfoRef
} from '../../poker-modals'
import { TableTopUpButtonRef } from '../../poker-table-view/components/table-top-up-button/table-top-up-button'
import { TableTabsRef } from '../components/table-tabs/table-tabs'
import { ModalHandHistoryOFC, ModalHandHistoryOFCRef, ModalMenuOFC, ModalRulesOFC, ModalRulesOFCRef, ModalStatsOFC } from '../../poker-table-view-ofc/modals'
import { ICustomImageXFadeRef } from '../../poker-table-view/components/custom-image-xfade'
import { PokerModalStatsRef } from '../../poker-modals/poker-modal-stats/poker-modal-stats.props'
import { PokerModalHandHistoryRef } from '../../poker-modals/poker-modal-hand-history/poker-modal-hand-history.props'
import { ModalStatsOFCRef } from '../../poker-table-view-ofc/modals/modal-stats-ofc/modal-stats-ofc.props'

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

export interface BuyInRef {
  show: () => void
  hide: () => void
}

export interface SharedComponentsRef {
  menu: RefObject<Modal & MenuModal>
  settings: RefObject<SettingsRef>
  theme: RefObject<PokerModalThemeRef>
  // playerDetails: RefObject<Modal>
  userInfo: RefObject<PokerModalUserInfoRef>
  stats: RefObject<PokerModalStatsRef>
  splashStats: RefObject<PokerModalSplashStatsRef>
  miniTourney: RefObject<MiniTourneyRef>
  miniTourneyV2: RefObject<IPokerModalMiniTourneyV2Ref>
  handHistory: RefObject<PokerModalHandHistoryRef>
  chat: RefObject<PokerModalChatRef>
  leaderboard: RefObject<PokerModalLeaderboardRef>
  topUp: RefObject<PokerModalTopupRef>
  topUpButton: RefObject<TableTopUpButtonRef[]>
  tableTabs: RefObject<TableTabsRef>
  desk: RefObject<ICustomImageXFadeRef[]>
  background: RefObject<ICustomImageXFadeRef[]>
  commonModal: RefObject<PokerModalCommonRef>
  commonModalTableInfo: RefObject<PokerModalTableInfoRef>
  buyIn: RefObject<BuyInRef>
  personalisedTarget: RefObject<PersonalisedTargetRef>
  missions: RefObject<PokerModalMissionsRef>
  ofcStats: RefObject<ModalStatsOFCRef>
  ofcMenu: RefObject<MenuModalOFC>
  ofcRules: RefObject<ModalRulesOFCRef>
  ofcHandHistory: RefObject<ModalHandHistoryOFCRef>
  transferWinnings: RefObject<PokerModalTransferWinningsRef>
  trophyInfo: RefObject<PokerModalTrophyInfoRef>
}

export const useGameSharedComponents = function(): {
  componentsRef: SharedComponentsRef
  modals: JSX.Element
  hideAllModals: () => void
} {

  const store = useStores()
  const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

  const componentsRef: SharedComponentsRef = {
    menu: useRef<Modal & MenuModal>(null),
    settings: useRef<Modal & SettingsRef>(null),
    theme: useRef<PokerModalThemeRef>(null),
    // playerDetails: useRef<Modal>(null),
    userInfo: useRef<PokerModalUserInfoRef>(null),
    stats: useRef<PokerModalStatsRef>(null),
    splashStats: useRef<PokerModalSplashStatsRef>(null),
    miniTourney: useRef<MiniTourneyRef>(null),
    miniTourneyV2: useRef<IPokerModalMiniTourneyV2Ref>(null),
    handHistory: useRef<PokerModalHandHistoryRef>(null),
    chat: useRef<PokerModalChatRef>(null),
    leaderboard: useRef<PokerModalLeaderboardRef>(null),
    topUp: useRef<PokerModalTopupRef>(null),
    topUpButton: useRef<TableTopUpButtonRef[]>(new Array(3).fill(null)),
    tableTabs: useRef<TableTabsRef>(null),
    commonModal: useRef<PokerModalCommonRef>(null),
    commonModalTableInfo: useRef<PokerModalTableInfoRef>(null),
    buyIn: useRef<BuyInRef>(null),
    desk: useRef<ICustomImageXFadeRef[]>(new Array(3).fill(null)),
    background: useRef<ICustomImageXFadeRef[]>(new Array(3).fill(null)),
    personalisedTarget: useRef<PersonalisedTargetRef>(null),
    missions: useRef<PokerModalMissionsRef>(null),
    ofcStats: useRef<ModalStatsOFCRef>(null),
    ofcMenu: useRef<MenuModalOFC>(null),
    ofcRules: useRef<ModalRulesOFCRef>(null),
    ofcHandHistory: useRef<ModalHandHistoryOFCRef>(null),
    transferWinnings: useRef<PokerModalTransferWinningsRef>(null),
    trophyInfo: useRef<PokerModalTrophyInfoRef>(null)
  }

  const modals = useMemo(() => (
    <>
      {(Device.isRelease || gameTableComponentsConfig.modalMissions) && <PokerModalMissions ref={componentsRef.missions}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalMenu) && <PokerModalMenu ref={componentsRef.menu} componentsRef={componentsRef} />}
      {(Device.isRelease || gameTableComponentsConfig.modalSettings) && <PokerModalSettings ref={componentsRef.settings} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTransferWinnings) && <PokerModalTransferWinnings ref={componentsRef.transferWinnings} componentsRef={componentsRef} />}
      {(Device.isRelease || gameTableComponentsConfig.modalTheme) && <PokerModalTheme ref={componentsRef.theme} componentsRef={componentsRef}/>}
      {/* {(Device.isRelease || gameTableComponentsConfig.modalPlayerDetails) && <PokerModalPlayerDetails ref={componentsRef.playerDetails} componentsRef={componentsRef}/>} */}
      {(Device.isRelease || gameTableComponentsConfig.modalUserInfo) && <PokerModalUserInfo ref={componentsRef.userInfo}  componentsRef={componentsRef} />}
      {(Device.isRelease || gameTableComponentsConfig.modalGameTableStats) && <PokerModalStats ref={componentsRef.stats} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalGameTableSplashStats) && <PokerModalSplashStats ref={componentsRef.splashStats} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalMiniTourney) && <PokerModalMiniTourneyWrapper ref={componentsRef.miniTourney} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalMiniTourney) && <PokerModalMiniTourneyV2 ref={componentsRef.miniTourneyV2} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalHandHistory) && <PokerModalHandHistory ref={componentsRef.handHistory} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalChat) && <PokerModalChat ref={componentsRef.chat} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalChat) && <PokerModalLeaderboard ref={componentsRef.leaderboard} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalTopUp) && <PokerModalTopup ref={componentsRef.topUp} componentsRef={componentsRef}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCommon) && <PokerModalCommon ref={componentsRef.commonModal}/>}
      {(Device.isRelease || gameTableComponentsConfig.modalCommonTable) && <PokerModalTableInfo ref={componentsRef.commonModalTableInfo} />}
      {(Device.isRelease || gameTableComponentsConfig.modalPersonalisedTarget) && <PokerModalPersonalisedTarget ref={componentsRef.personalisedTarget}/>}
      {(Device.isRelease || gameTableComponentsConfig.trophyInfo) && <PokerModalTrophyInfo ref={componentsRef.trophyInfo} />}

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
