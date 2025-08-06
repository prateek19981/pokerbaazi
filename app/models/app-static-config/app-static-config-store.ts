import { parseBool } from '@baazi-games/js-common-utils'
import { config } from '@config'
import { flow, types } from 'mobx-state-tree'
import { camelCase } from 'lodash'
import { ModelActions } from 'mobx-state-tree/dist/types/complex-types/model'
import semverParse from 'semver/functions/parse'
import satisfies from 'semver/functions/satisfies'

import { Api, CleverTap, Logger, updateConnectorMessages } from '@services'
import { Device } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'

import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { achievementsConfig } from './achievements-config'
import { poyLeaderboardConfig } from './poy-leaderboard'
import { allinOrFoldGameConfig } from './allin-fold-game-config'
import { appInboxConfig } from './app-inbox-config'
import { appReviewConfig } from './app-review-config'
import { badBeatCounterConfig } from './bad-beat-counter-config'
import { bottomTabsConfigV2, bottomTabsConfigV3, bottomTabsConfigV4, bottomTabsConfigV5, bottomTabsDesignConfig, bottomTabsConfigV6, bottomTabsDesignConfigV2 } from './bottom-tabs-config'
import { cashGameConfig } from './cash-game-config'
import { bombPotConfig } from './bomb-pot-config'
import { interactiveRitConfig } from './interactive-rit-config'
import { evCashoutConfig } from './ev-cashout-config'
import { facebookPictureConfig } from './facebook-picture-config'
import { freeAppConfig } from './free-app-config'
import { gameAllConfig } from './game-all-config'
import { gameTableComponentsConfig } from './game-table-components-config'
import { gameTableConfig } from './game-table-config'
import { handReplayerConfig } from './hand-replayer-config'
import { highlightCardsConfig } from './highlight-cards-config'
import { homeVideoConfig } from './home-video-config'
import { learnVideoConfig } from './learn-video-config'
import { notificationConfig } from './notification-config'
import { ofcGameConfig } from './ofc-game-config'
import { ofcRewardsConfig } from './ofc-rewards-config'
import { pokerTvConfig } from './poker-tv-config'
import { privateTableConfig } from './private-table-config'
import { rafConfig } from './raf-config'
import { raiseABugConfig } from './raise-a-bug-config'
import { responsibleGamingConfig } from './responsible-gaming-config'
import { rgConfig } from './rg-config'
import { sessionConfig } from './session-config'
import { snowfallConfig } from './snowfall-config'
import { socialMediaConfig } from './social-media-config'
import { specialSeriesConfig } from './special-series-config'
import { specialThemeAnthemConfigV2 } from './special-theme-anthem-config'
import { splashThePotConfig } from './splash-the-pot-config'
import { festivitiesConfig } from './festivities-config'
import { statesConfig } from './states-config'
import { apiErrorConfig } from './static-api-error-config'
import { registerScreenConfig } from './static-auth-config'
import { biometricsConfig } from './static-biometrics-config'
import { cashierConfig } from './static-cashier-config'

import { chatConfig } from './static-chat-config'
import { emojiConfig } from './static-emoji-config'
import { fastGameConfig } from './static-fast-game-config'
import { gameSettingsConfig } from './static-game-settings-config'
import { homeConfig } from './static-home-config'
import { homeFaqConfig } from './static-home-faq-config'
import { homeMusicConfig } from './static-home-music-config'
import { joinWaitListConfig } from './static-join-waitlist-config'
import { kycConfig } from './static-kyc-config'
import { leaderboardConfig } from './static-leaderboard-config'
import { loaderConfig } from './static-loader-config'
import { missionsConfig } from './static-missions-config'
import { moreConfig } from './static-more-config'
import { myCareerConfig } from './static-my-career-config'
import { ngeEnvConfig } from './static-nge-env-config'
import { plotlineConfig } from './static-plotline-config'
import { pokerRushConfig } from './static-poker-config'
import { practiceGamesConfig } from './static-practice-games-config'
import { rabbitCardsConfig } from './static-rabbit-cards-config'
import { satelliteDescriptionConfig } from './static-satellite-tourney-config'
import { sitAndGoConfig } from './static-sit-and-go-config'
import { supportConfig } from './static-support-config'
import { throwableConfig } from './static-throwable-config'
import { tournamentConfig } from './static-tournament-config'
import { tournamentHighlightsConfig } from './static-tournament-highlights-config'
import { tutorialConfig, tutorialUsersData } from './static-tutorial-events'
import { userAvatarConfig } from './static-user-avatar-config'
import { superHoldemGameConfig } from './super-holdem-game-config'
import { tournamentWinnersConfig } from './tournament-winners.config'
import { goatTournamentWinnersConfig } from './goat-tournament-winners.config'
import { tutorialEnableConfig } from './tutorial-enable-config'
import { userSegmentConfig } from './user-segment-config'
import { pubSubEventsConfig } from './pubsub-events-config'
import { tableInfoModalConfig } from './table-info-modal-config'
import { tableInfoModalConfigV2 } from './table-info-modal-config-v2'
import { wptTournamentWinnersConfig } from './wpt-tournament-winners.config'
import { pokerTeamProConfig } from './pokerteampro-config'
import { npsUserConfig } from './nps-user-config'
import { personalisedTargetConfig } from './personalised-target-config'
import { trophyCabinetConfig } from './trophy-cabinet-config'
import { npcConfig } from './npc-config'
import { aicConfig } from './aic-config'
import { npcGlorifyConfig } from './npc-glorify-config'
import { tourneyNotificationConfig } from './tourney-notification-config'
import { winnersModuleConfig } from './winners-config'
import { npsMusicConfig } from './nps-music-config'
import { headerUpgradeButtonConfig } from './header-upgrade-button-config'
import { stateRestrictionConfig } from './state-restriction-config'
import { pokershotConfig } from './poker-shot-config'
import { pokerTableSpecifications } from './table-specifications-config'
import { pokerTableSpecificationsV2 } from './table-specifications-config-v2'
import { lobbyFeatureSpecifications } from './lobby-feature-specifications-config'
import { lobbyFeatureSpecificationsV3 } from './lobby-feature-specifications-config-v3'
import { ticketRefundConfig } from './ticket-refund-config'
import { moneyMakerConfig } from './money-maker-config'
import { messageConfig } from './message-config'
import { pbUpgradeConfig } from './pb-upgrade-config'
import { splashThePotV2Config } from './splash-the-pot-v2-config'
import { lobbyDrawerConfig } from './static-lobby-drawer-config'
import { tableThemeConfig } from './table-theme-config'
import { pslConfig } from './psl-config'
import { appIconConfig } from './app-icon-config'
import { pokerTvFeedbackConfig } from './poker-tv-feedback-config'
import { myTicketsConfig } from './my-tickets-config'
import { newEvIRitConfig } from './new-ev-irit-config'
import { guestScreensConfig } from './guest-screens-config'

export const AppStaticConfigData = {
  poyLeaderboardConfig,
  achievementsConfig,
  allinOrFoldGameConfig,
  apiErrorConfig,
  appInboxConfig,
  appReviewConfig,
  baseHomeConfig: {
    homeConfig,
    homeBanners: {}
  },
  biometricsConfig,
  bottomTabsDesignConfig,
  bottomTabsDesignConfigV2,
  bottomTabsConfigV2,
  bottomTabsConfigV3,
  bottomTabsConfigV4,
  bottomTabsConfigV5,
  bottomTabsConfigV6,
  cashGameConfig,
  bombPotConfig,
  interactiveRitConfig,
  evCashoutConfig,
  cashierConfig,
  chatConfig,
  emojiConfig,
  fastGameConfig,
  freeAppConfig,
  fullHomeConfig: {
    homeConfig,
    homeBanners: {}
  },
  tableThemeConfig,
  gameSettingsConfig,
  gameTableComponentsConfig,
  gameTableConfig,
  handReplayerConfig,
  highlightCardsConfig,
  homeConfig,
  homeFaqConfig,
  homeVideoConfig,
  joinWaitListConfig,
  kycConfig,
  leaderboardConfig,
  learnVideoConfig,
  loaderConfig,
  missionsConfig,
  moreConfig,
  myCareerConfig,
  ngeEnvConfig,
  notificationConfig,
  plotlineConfig,
  pokerRushConfig,
  practiceGamesConfig,
  privateTableConfig,
  rabbitCardsConfig,
  registerScreenConfig,
  responsibleGamingConfig,
  rgConfig,
  satelliteDescriptionConfig,
  sessionConfig,
  sitAndGoConfig,
  tournamentHighlightsConfig,
  snowfallConfig,
  socialMediaConfig,
  specialSeriesConfig,
  specialThemeAnthemConfigV2,
  superHoldemGameConfig,
  supportConfig,
  throwableConfig,
  tournamentConfig,
  tutorialConfig,
  tutorialEnableConfig,
  tutorialUsersData,
  userAvatarConfig,
  badBeatCounterConfig,
  gameAllConfig,
  pokerTvConfig,
  facebookPictureConfig,
  homeMusicConfig,
  npsMusicConfig,
  ofcGameConfig,
  ofcRewardsConfig,
  raiseABugConfig,
  splashThePotConfig,
  splashThePotV2Config,
  festivitiesConfig,
  rafConfig,
  userSegmentConfig,
  tournamentWinnersConfig,
  goatTournamentWinnersConfig,
  wptTournamentWinnersConfig,
  moneyMakerConfig,
  winnersModuleConfig,
  pokerTeamProConfig,
  pubSubEventsConfig,
  personalisedTargetConfig,
  statesConfig,
  tableInfoModalConfig,
  tableInfoModalConfigV2,
  npsUserConfig,
  trophyCabinetConfig,
  npcConfig,
  aicConfig,
  npcGlorifyConfig,
  tourneyNotificationConfig,
  headerUpgradeButtonConfig,
  stateRestrictionConfig,
  pokershotConfig,
  // shuffledConfig,
  pokerTableSpecifications,
  pokerTableSpecificationsV2,
  lobbyFeatureSpecifications,
  lobbyFeatureSpecificationsV3,
  ticketRefundConfig,
  messageConfig,
  pbUpgradeConfig,
  lobbyDrawerConfig,
  pslConfig,
  appIconConfig,
  pokerTvFeedbackConfig,
  myTicketsConfig,
  newEvIRitConfig,
  guestScreensConfig
}

export enum AppTheme {
  DEFAULT = 'default',
  LIGHT = 'light',
  DARK = 'dark'
}

export type TAvatarGroups = {
  [key: string]: {
    order: number
    isAIC?: boolean
    showInAllAvatars: boolean
    categoryImageUrl: string
    avatars: ObjectTypeString
    avatarIds: number[]
  }
}

const DefaultAvatarGroups: TAvatarGroups = {
  'Avatars': {
    order: 1,
    isAIC: false,
    showInAllAvatars: true,
    categoryImageUrl: '',
    avatars: {
      '1': ''
    },
    avatarIds: [1]
  }
}

const staticConfigActions = (self): ModelActions => ({
  fetchConfig: flow(function *(segmentKey = DEFAULT_SEGMENT_KEY) {
    try {
      const response = yield Api.getAppStaticConfig({ segmentKey, isRelease: Device.isRelease })
      const data = JSON.parse(JSON.stringify(response?.msg).replace(/\\\\n/g, '\\n'))

      if (data) {
        Object.keys(data).forEach((configKey) => {
          if (configKey === 'homeConfig') {
            const newHomeConfig = { ...(self[configKey] || {}), ...(data[configKey] || {}) }
            if (newHomeConfig.sections) {
              const sections = [...newHomeConfig.sections].map((section) => section)
              if (self.leaderboardConfig.showBannerOnHome) {
                sections.push({ order: self.leaderboardConfig.homeBannerOrder, key: self.leaderboardConfig.key })
              }
              sections.sort((a, b) => a.order - b.order)
              self.homeConfig = { ...newHomeConfig, sections }
            }
          } else {
            self[configKey] = { ...(self[configKey] || {}), ...(data[configKey] || {}) }
          }
        })
      }
    } catch (err) {
      Logger.log(`Fetch static app config: ${err}`)
    }
  }),

  fetchErrorsConfig: flow(function *(segmentKey = DEFAULT_SEGMENT_KEY) {
    try {
      const response = yield Api.getErrorsConfig({ segmentKey, isRelease: Device.isRelease })
      const data = response?.msg
      if (data) {
        self.apiErrorConfig = data
      }
    } catch (err) {
      Logger.log(`Fetch static app error config: ${err}`)
    }
  }),

  fetchDefaultAppStaticConfig: flow(function *() {
    yield Promise.all([
      new Promise((resolve) => self.fetchConfig(DEFAULT_SEGMENT_KEY).then(resolve)),
      new Promise((resolve) => self.rootStore.AppConfigStore.fetchConfig(DEFAULT_SEGMENT_KEY).then(resolve))
    ])
    if (Device.isFull) {
      self.fetchErrorsConfig(DEFAULT_SEGMENT_KEY)
    }
    self.baseHomeConfig = {
      homeConfig: self.homeConfig,
      homeBanners: self.rootStore.AppConfigStore.homeBanners
    }
    self.isDefaultConfigFetched = true
  }),

  fetchAppStaticConfig: flow(function *(force = false, forceUserConfigSegment = '', forceUserBannerSegment = '') {
    try {
      if (!self.isDefaultConfigFetched || force) {
        yield self.fetchDefaultAppStaticConfig()
      }
      updateConnectorMessages(self.messageConfig)
      //  TODO - structure BO messages in better manner
      // mergeRemoteEnMessages updates the local en.json translation object with remote messages, BO messageJson not adequete currently.
      // mergeRemoteEnMessages(self.messageConfig)

      if (Device.isFull && self.rootStore.AuthStore.isLoggedIn) {
        const localUserSegment = self.rootStore?.AppStateStore?.userSessionType
        const { cleverTapUserConfigSegment, cleverTapUserBannerSegment } = yield CleverTap.getCTUserSegment() || {}
        const finalUserConfigSegment = forceUserConfigSegment || cleverTapUserConfigSegment || localUserSegment || self.rootStore.AppConfigStore.userConfigSegment
        const finalUserBannerSegment = forceUserBannerSegment || cleverTapUserBannerSegment || localUserSegment || self.rootStore.AppConfigStore.userBannerSegment
        Logger.log(JSON.stringify({ localUserSegment, cleverTapUserConfigSegment, cleverTapUserBannerSegment, finalUserConfigSegment, finalUserBannerSegment }))

        self.rootStore.AppConfigStore.updateUserConfigSegment(finalUserConfigSegment)
        self.rootStore.AppConfigStore.updateUserBannerSegment(finalUserBannerSegment)

        const requests: Promise<ObjectType>[] = []

        if (
          finalUserConfigSegment &&
          finalUserConfigSegment !== DEFAULT_SEGMENT_KEY &&
          (self.lastFetchedConfigSegment !== finalUserConfigSegment || force)
        ) {
          self.lastFetchedConfigSegment = finalUserConfigSegment
          requests.push(new Promise((resolve) => self.fetchConfig(finalUserConfigSegment).then(resolve)))
        }

        if (
          finalUserBannerSegment &&
          finalUserBannerSegment !== DEFAULT_SEGMENT_KEY &&
          (self.lastFetchedBannerSegment !== finalUserBannerSegment || force)
        ) {
          self.lastFetchedBannerSegment = finalUserBannerSegment
          requests.push(new Promise((resolve) => self.rootStore.AppConfigStore.fetchConfig(finalUserBannerSegment).then(resolve)))
        }

        if (requests.length) {
          yield Promise.all(requests)
        }
      }
      self.fullHomeConfig = {
        homeConfig: { ...self.baseHomeConfig.homeConfig, ...self.homeConfig },
        homeBanners: { ...self.baseHomeConfig.homeBanners, ...self.rootStore.AppConfigStore.homeBanners }
      }
    } catch (err) {
      Logger.error(`'[fetchAppStaticConfig_error]': ${err}`, err)
      self.fullHomeConfig = self.baseHomeConfig
    }
  }),

  getErrorText: function (error: { message: string; code: string }, defaultErrorMessage = ''): string {
    const errorMessage = (error?.message?.split('.') || [])[0] || defaultErrorMessage
    const errorCode = error?.code + ''
    const message = camelCase(errorMessage)
    const isCodeExistInJson = !!self.apiErrorConfig[errorCode]
    const errorJson = isCodeExistInJson ? self.apiErrorConfig[errorCode] : self.apiErrorConfig.defaultErrorMessages
    return (
      isCodeExistInJson
        ? errorJson?.[message] || errorJson?.fallbackMessage || ''
        : errorJson?.[defaultErrorMessage] || errorJson?.fallbackMessage || ''
    ).replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID)
  },

  getMSiteConfig: flow(function *(mSiteConfigFileName) {
    try {
      const response = yield Api.getMSiteStaticConfig({ mSiteConfigFileName })
      return response?.msg
    } catch (err) {
      Logger.log(`Fetch static MSite config: ${err}`)
    }
  }),

  isOutsEnabled: function (isNewGameEngine: boolean): boolean {
    return isNewGameEngine
      ? parseBool(self.gameTableConfig.equityConfig?.ngeOutsEnabled)
      : parseBool(self.gameTableConfig.equityConfig?.ogeOutsEnabled)
  }
})

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    achievementsConfig: types.frozen(AppStaticConfigData.achievementsConfig),
    allinOrFoldGameConfig: types.frozen(AppStaticConfigData.allinOrFoldGameConfig),
    appInboxConfig: types.frozen(AppStaticConfigData.appInboxConfig),
    appReviewConfig: types.frozen(AppStaticConfigData.appReviewConfig),
    apiErrorConfig: types.frozen(AppStaticConfigData.apiErrorConfig),
    appTheme: types.optional(
      types.enumeration(Object.values(AppTheme)),
      Device.isFull ? AppTheme.DEFAULT : Device.isFree ? AppTheme.DARK : AppTheme.LIGHT
    ),
    baseHomeConfig: types.frozen(AppStaticConfigData.baseHomeConfig),
    biometricsConfig: types.frozen(AppStaticConfigData.biometricsConfig),
    bottomTabsConfigV2: types.frozen(AppStaticConfigData.bottomTabsConfigV2),
    bottomTabsDesignConfig: types.frozen(AppStaticConfigData.bottomTabsDesignConfig),
    bottomTabsDesignConfigV2: types.frozen(AppStaticConfigData.bottomTabsDesignConfigV2),
    bottomTabsConfigV3: types.frozen(AppStaticConfigData.bottomTabsConfigV3),
    bottomTabsConfigV4: types.frozen(AppStaticConfigData.bottomTabsConfigV4),
    bottomTabsConfigV5: types.frozen(AppStaticConfigData.bottomTabsConfigV5),
    bottomTabsConfigV6: types.frozen(AppStaticConfigData.bottomTabsConfigV6),
    cashGameConfig: types.frozen(AppStaticConfigData.cashGameConfig),
    bombPotConfig: types.frozen(AppStaticConfigData.bombPotConfig),
    interactiveRitConfig: types.frozen(AppStaticConfigData.interactiveRitConfig),
    evCashoutConfig: types.frozen(AppStaticConfigData.evCashoutConfig),
    cashierConfig: types.frozen(AppStaticConfigData.cashierConfig),
    chatConfig: types.frozen(AppStaticConfigData.chatConfig),
    drawerStatus: types.optional(types.string, 'closed'),
    emojiConfig: types.frozen(AppStaticConfigData.emojiConfig),
    fastGameConfig: types.frozen(AppStaticConfigData.fastGameConfig),
    freeAppConfig: types.frozen(AppStaticConfigData.freeAppConfig),
    fullHomeConfig: types.frozen(AppStaticConfigData.fullHomeConfig),
    gameAllConfig: types.frozen(AppStaticConfigData.gameAllConfig),
    gameSettingsConfig: types.frozen(AppStaticConfigData.gameSettingsConfig),
    gameTableComponentsConfig: types.frozen(AppStaticConfigData.gameTableComponentsConfig),
    gameTableConfig: types.frozen(AppStaticConfigData.gameTableConfig),
    handReplayerConfig: types.frozen(AppStaticConfigData.handReplayerConfig),
    highlightCardsConfig: types.frozen(AppStaticConfigData.highlightCardsConfig),
    homeConfig: types.frozen(AppStaticConfigData.homeConfig),
    homeFaqConfig: types.frozen(AppStaticConfigData.homeFaqConfig),
    homeVideoConfig: types.frozen(AppStaticConfigData.homeVideoConfig),
    joinWaitListConfig: types.frozen(AppStaticConfigData.joinWaitListConfig),
    kycConfig: types.frozen(AppStaticConfigData.kycConfig),
    leaderboardConfig: types.frozen(AppStaticConfigData.leaderboardConfig),
    learnVideoConfig: types.frozen(AppStaticConfigData.learnVideoConfig),
    loaderConfig: types.frozen(AppStaticConfigData.loaderConfig),
    missionsConfig: types.frozen(AppStaticConfigData.missionsConfig),
    moreConfig: types.frozen(AppStaticConfigData.moreConfig),
    myCareerConfig: types.frozen(AppStaticConfigData.myCareerConfig),
    ngeEnvConfig: types.frozen(AppStaticConfigData.ngeEnvConfig),
    notificationConfig: types.frozen(AppStaticConfigData.notificationConfig),
    optionsOpen: types.optional(types.boolean, true),
    plotlineConfig: types.frozen(AppStaticConfigData.plotlineConfig),
    pokerRushConfig: types.frozen(AppStaticConfigData.pokerRushConfig),
    practiceGamesConfig: types.frozen(AppStaticConfigData.practiceGamesConfig),
    privateTableConfig: types.frozen(AppStaticConfigData.privateTableConfig),
    rabbitCardsConfig: types.frozen(AppStaticConfigData.rabbitCardsConfig),
    registerScreenConfig: types.frozen(AppStaticConfigData.registerScreenConfig),
    raiseABugConfig: types.frozen(AppStaticConfigData.raiseABugConfig),
    rafConfig: types.frozen(AppStaticConfigData.rafConfig),
    responsibleGamingConfig: types.frozen(AppStaticConfigData.responsibleGamingConfig),
    rgConfig: types.frozen(AppStaticConfigData.rgConfig),
    poyLeaderboardConfig: types.frozen(AppStaticConfigData.poyLeaderboardConfig),
    satelliteDescriptionConfig: types.frozen(AppStaticConfigData.satelliteDescriptionConfig),
    sessionConfig: types.frozen(AppStaticConfigData.sessionConfig),
    sitAndGoConfig: types.frozen(AppStaticConfigData.sitAndGoConfig),
    tournamentHighlightsConfig: types.frozen(AppStaticConfigData.tournamentHighlightsConfig),
    snowfallConfig: types.frozen(AppStaticConfigData.snowfallConfig),
    socialMediaConfig: types.frozen(AppStaticConfigData.socialMediaConfig),
    specialSeriesConfig: types.frozen(AppStaticConfigData.specialSeriesConfig),
    specialThemeAnthemConfigV2: types.frozen(AppStaticConfigData.specialThemeAnthemConfigV2),
    superHoldemGameConfig: types.frozen(AppStaticConfigData.superHoldemGameConfig),
    supportConfig: types.frozen(AppStaticConfigData.supportConfig),
    throwableConfig: types.frozen(AppStaticConfigData.throwableConfig),
    tournamentConfig: types.frozen(AppStaticConfigData.tournamentConfig),
    tutorialConfig: types.frozen(AppStaticConfigData.tutorialConfig),
    tutorialEnableConfig: types.frozen(AppStaticConfigData.tutorialEnableConfig),
    tutorialUsersData: types.frozen(AppStaticConfigData.tutorialUsersData),
    userAvatarConfig: types.frozen(AppStaticConfigData.userAvatarConfig),
    badBeatCounterConfig: types.frozen(AppStaticConfigData.badBeatCounterConfig),
    pokerTvConfig: types.frozen(AppStaticConfigData.pokerTvConfig),
    facebookPictureConfig: types.frozen(AppStaticConfigData.facebookPictureConfig),
    homeMusicConfig: types.frozen(AppStaticConfigData.homeMusicConfig),
    npsMusicConfig: types.frozen(AppStaticConfigData.npsMusicConfig),
    ofcGameConfig: types.frozen(AppStaticConfigData.ofcGameConfig),
    ofcRewardsConfig: types.frozen(AppStaticConfigData.ofcRewardsConfig),
    splashThePotConfig: types.frozen(AppStaticConfigData.splashThePotConfig),
    splashThePotV2Config: types.frozen(AppStaticConfigData.splashThePotV2Config),
    festivitiesConfig: types.frozen(AppStaticConfigData.festivitiesConfig),
    userSegmentConfig: types.frozen(AppStaticConfigData.userSegmentConfig),
    tournamentWinnersConfig: types.frozen(AppStaticConfigData.tournamentWinnersConfig),
    goatTournamentWinnersConfig: types.frozen(AppStaticConfigData.goatTournamentWinnersConfig),
    wptTournamentWinnersConfig: types.frozen(AppStaticConfigData.wptTournamentWinnersConfig),
    moneyMakerConfig: types.frozen(AppStaticConfigData.moneyMakerConfig),
    winnersModuleConfig: types.frozen(AppStaticConfigData.winnersModuleConfig),
    pubSubEventsConfig: types.frozen(AppStaticConfigData.pubSubEventsConfig),
    personalisedTargetConfig: types.frozen(AppStaticConfigData.personalisedTargetConfig),
    statesConfig: types.frozen(AppStaticConfigData.statesConfig),
    tableInfoModalConfig: types.frozen(AppStaticConfigData.tableInfoModalConfig),
    tableInfoModalConfigV2: types.frozen(AppStaticConfigData.tableInfoModalConfigV2),
    pokerTeamProConfig: types.frozen(AppStaticConfigData.pokerTeamProConfig),
    npsUserConfig: types.frozen(AppStaticConfigData.npsUserConfig),
    trophyCabinetConfig: types.frozen(AppStaticConfigData.trophyCabinetConfig),
    npcConfig: types.frozen(AppStaticConfigData.npcConfig),
    aicConfig: types.frozen(AppStaticConfigData.aicConfig),
    npcGlorifyConfig: types.frozen(AppStaticConfigData.npcGlorifyConfig),
    tourneyNotificationConfig: types.frozen(AppStaticConfigData.tourneyNotificationConfig),
    headerUpgradeButtonConfig: types.frozen(AppStaticConfigData.headerUpgradeButtonConfig),
    stateRestrictionConfig: types.frozen(AppStaticConfigData.stateRestrictionConfig),
    pokershotConfig: types.frozen(AppStaticConfigData.pokershotConfig),
    // shuffledConfig: types.frozen(AppStaticConfigData.shuffledConfig),
    lobbyFeatureSpecifications: types.frozen(AppStaticConfigData.lobbyFeatureSpecifications),
    lobbyFeatureSpecificationsV3: types.frozen(AppStaticConfigData.lobbyFeatureSpecificationsV3),
    pokerTableSpecifications: types.frozen(AppStaticConfigData.pokerTableSpecifications),
    pokerTableSpecificationsV2: types.frozen(AppStaticConfigData.pokerTableSpecificationsV2),
    ticketRefundConfig: types.frozen(AppStaticConfigData.ticketRefundConfig),
    messageConfig: types.frozen(AppStaticConfigData.messageConfig),
    pbUpgradeConfig: types.frozen(AppStaticConfigData.pbUpgradeConfig),
    lobbyDrawerConfig: types.frozen(AppStaticConfigData.lobbyDrawerConfig),
    tableThemeConfig: types.frozen(AppStaticConfigData.tableThemeConfig),
    pslConfig: types.frozen(AppStaticConfigData.pslConfig),
    appIconConfig: types.frozen(AppStaticConfigData.appIconConfig),
    pokerTvFeedbackConfig: types.frozen(AppStaticConfigData.pokerTvFeedbackConfig),
    myTicketsConfig: types.frozen(AppStaticConfigData.myTicketsConfig),
    newEvIRitConfig: types.frozen(AppStaticConfigData.newEvIRitConfig),
    guestScreensConfig: types.frozen(AppStaticConfigData.guestScreensConfig)
  })
  .volatile(() => ({
    isDefaultConfigFetched: false,
    lastFetchedConfigSegment: '',
    lastFetchedBannerSegment: ''
  }))
  .extend(withRootStore)
  .actions(staticConfigActions)
  .views((self) => ({
    get notificationShow(): boolean {
      return notificationConfig.notificationShow
    },

    get maxNotificationShowAttempts(): number {
      return notificationConfig.maxNotificationShowAttempts
    },

    get cashGameListTags(): ObjectType {
      let tableTags = {}
      if (self.cashGameConfig.tagsEnabled) {
        self.cashGameConfig?.tagInfo?.forEach(
          (tagInfoItem: { gameId: number; bigBlind: number; imageUrl: string; imageWidth: number; imageHeight: number }) => {
            const key = `${tagInfoItem?.gameId}_${tagInfoItem?.bigBlind}`
            tableTags = {
              ...tableTags,
              [key]: {
                imageUrl: tagInfoItem?.imageUrl,
                imageWidth: tagInfoItem?.imageWidth,
                imageHeight: tagInfoItem?.imageHeight
              }
            }
          }
        )
      }
      return tableTags
    },

    get ofcListTags(): ObjectType {
      let tableTags = {}
      const { ofcTagsConfig } = self.ofcGameConfig
      if (ofcTagsConfig?.tagsEnabled) {
        ofcTagsConfig?.tagInfo?.forEach(
          (tagInfoItem: { fantasyGroupId: number; pointValue: number; imageUrl: string; imageWidth: number; imageHeight: number }) => {
            const key = `${tagInfoItem?.fantasyGroupId}_${tagInfoItem?.pointValue}`
            tableTags = {
              ...tableTags,
              [key]: {
                imageUrl: tagInfoItem?.imageUrl,
                imageWidth: tagInfoItem?.imageWidth,
                imageHeight: tagInfoItem?.imageHeight
              }
            }
          }
        )
      }
      return tableTags
    },

    get cashGameFeatures(): ObjectType {
      let features = {}
      if (self.cashGameConfig?.features?.enabled) {
        self.cashGameConfig?.features?.featureConfig?.forEach(
          (featureItem: { gameId: number; bigBlind: number; lbPrize: number; rit: boolean; turbo: boolean; anonymous: boolean }) => {
            const key = `${featureItem?.gameId}_${featureItem?.bigBlind}`
            features = {
              ...features,
              [key]: {
                lbPrize: featureItem?.lbPrize,
                rit: featureItem?.rit,
                turbo: featureItem?.turbo,
                anonymous: featureItem?.anonymous
              }
            }
          }
        )
      }
      return features
    },
    get isCashGameFeaturesEnabled(): boolean {
      return self.cashGameConfig?.features?.enabled
    },
    get cashGameBuyInPercent(): ObjectType {
      let buyInData = {}
      if (self.cashGameConfig.buyInEnabled) {
        self.cashGameConfig?.buyInInfo?.forEach((buyIn: { gameId: number; bigBlind: number; buyInPercent: number }) => {
          const key = `${buyIn?.gameId}_${buyIn?.bigBlind}`
          buyInData = {
            ...buyInData,
            [key]: buyIn.buyInPercent
          }
        })
      }

      return buyInData
    },
    get playStoreHideDetails(): boolean {
      const approvedVersion = Device.isIOS ? self.freeAppConfig?.approvedVersionIOS : self.freeAppConfig?.approvedVersion
      return (
        !Device.isFull &&
        Device.isProd &&
        satisfies(semverParse(config.VERSION_ROW)?.version || '', `> ${semverParse(approvedVersion)?.version}`)
      )
    },
    get bannedState(): string[] {
      return self.cashierConfig?.bannedState || AppStaticConfigData.cashierConfig.bannedState
    },
    get suggestedAddCashAmounts(): number[] {
      return self.cashierConfig?.suggestedAddCashAmounts || AppStaticConfigData.cashierConfig.suggestedAddCashAmounts
    },
    get chatPhrases(): string[] {
      return self.chatConfig?.chatPhrases || AppStaticConfigData.chatConfig.chatPhrases
    },
    get voiceMaxDuration(): number {
      return self.chatConfig?.voiceMaxDuration || AppStaticConfigData.chatConfig.voiceMaxDuration
    },
    get socialMedia(): SocialMediaNavigationType[] {
      return self.socialMediaConfig
    },
    get allAvatars(): TAvatarGroups {
      const allAvatars: TAvatarGroups = self.userAvatarConfig.allAvatars ? { ...self.userAvatarConfig.allAvatars } : { ...DefaultAvatarGroups }
      return Object.keys(allAvatars)
        .sort((a, b) => allAvatars[a].order - allAvatars[b].order)
        .reduce((obj, key) => {
          obj[key] = allAvatars[key]
          return obj
        }, {})
    },
    get allUniqueAvatarIds(): ObjectTypeString {
      return self.userAvatarConfig.avatarMappings
    }
  }))
  .actions((self) => ({
    validateGameTableComponentsConfig: (): void => {
      const newKey = Object.keys(AppStaticConfigData.gameTableComponentsConfig).find(
        (key): boolean => self.gameTableComponentsConfig[key] === undefined
      )
      if (newKey) {
        self.gameTableComponentsConfig = AppStaticConfigData.gameTableComponentsConfig
      }
    },
    toggleRabbitCards: (): void => {
      self.rabbitCardsConfig = { ...self.rabbitCardsConfig, rabbitCardsEnabled: !self.rabbitCardsConfig.rabbitCardsEnabled }
    },
    toggleBuyInPreferences: (): void => {
      self.gameSettingsConfig = { ...self.gameSettingsConfig, buyInPreferencesEnabled: !self.gameSettingsConfig.buyInPreferencesEnabled }
    },
    toggleDefaultBuyIn: (): void => {
      self.gameSettingsConfig = { ...self.gameSettingsConfig, defaultBuyinEnabled: !self.gameSettingsConfig.defaultBuyinEnabled }
    },
    toggleAutoTopUp: (): void => {
      self.gameSettingsConfig = { ...self.gameSettingsConfig, autoTopUpEnabled: !self.gameSettingsConfig.autoTopUpEnabled }
    },
    toggleAllinOrFoldGame: (): void => {
      self.allinOrFoldGameConfig = {
        ...self.allinOrFoldGameConfig,
        allinOrFoldGameEnabled: !self.allinOrFoldGameConfig.allinOrFoldGameEnabled
      }
    },
    toggleBiometrics: (): void => {
      self.biometricsConfig = {
        enabled: !self.biometricsConfig.enabled,
        force: self.biometricsConfig.enabled ? false : self.biometricsConfig.force
      }
      if (!self.biometricsConfig.enabled) {
        self.rootStore.BiometricsStore.toggleBiometrics(false, false)
      }
    },
    toggleSuperHoldemGame: (): void => {
      self.superHoldemGameConfig = { ...self.superHoldemGameConfig, superHoldemEnabled: !self.superHoldemGameConfig.superHoldemEnabled }
    },
    toggleForceBiometrics: (): void => {
      self.biometricsConfig = {
        enabled: !self.biometricsConfig.force ? true : self.biometricsConfig.enabled,
        force: !self.biometricsConfig.force
      }
    }
  }))
  .actions((self) => ({
    setAppTheme: (theme: AppTheme): void => {
      self.appTheme = theme
    },
    toggleOptionsOpen: (): void => {
      self.optionsOpen = !self.optionsOpen
    },

    setDrawerStatus: (status: string): void => {
      self.drawerStatus = status
    },

    toggleEnableTutorial: (): void => {
      self.tutorialEnableConfig = { enableTutorial: !self.tutorialEnableConfig.enableTutorial }
    },

    togglePrivateGames: (): void => {
      self.privateTableConfig = { ...self.privateTableConfig, ngePrivateGamesEnabled: !self.privateTableConfig.ngePrivateGamesEnabled }
    },

    toggleNpsEnable: (): void => {
      self.specialSeriesConfig = { ...self.specialSeriesConfig, specialSeriesEnabled: !self.specialSeriesConfig.specialSeriesEnabled }
    },

    toggleGameTableComponents: (componentName: string): void => {
      self.gameTableComponentsConfig = {
        ...self.gameTableComponentsConfig,
        [componentName]: !self.gameTableComponentsConfig[componentName]
      }
    }
  }))
