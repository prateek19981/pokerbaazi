import { camelCase } from 'lodash'
import { types, flow } from 'mobx-state-tree'

import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'

import { Api, CleverTap, ErrorHandler, Logger } from '@services'
import { config } from '@config'
import { Device } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'

import { chatConfig } from './static-chat-config'
import { homeFaqConfig } from './static-home-faq-config'
import { cashierConfig } from './static-cashier-config'
import { registerScreenConfig } from './static-auth-config'
import { socialMediaConfig } from './social-media-config'
import { homeConfig } from './static-home-config'
import { appInboxConfig } from './app-inbox-config'
import { apiErrorConfig } from './static-api-error-config'
import { specialThemeAnthemConfig } from './special-theme-anthem-config'
import { satelliteDescriptionConfig } from './static-satellite-tourney-config'
import { kycConfig } from './static-kyc-config'
import { loaderConfig } from './static-loader-config'
import { moreConfig } from './static-more-config'
import { leaderboardConfig } from './static-leaderboard-config'
import { fastGameConfig } from './static-fast-game-config'
import { tournamentConfig } from './static-tournament-config'
import { allinOrFoldGameConfig } from './allin-fold-game-config'
import { biometricsConfig } from './static-biometrics-config'
import { practiceGamesConfig } from './static-practice-games-config'
import { cashGameConfig } from './cash-game-config'
import { homeVideoConfig } from './home-video-config'
import { learnVideoConfig } from './learn-video-config'
import { freeAppConfig } from './free-app-config'
import { responsibleGamingConfig } from './responsible-gaming-config'
import { privateTableConfig } from './private-table-config'
import { tutorialUsersData, tutorialConfig } from './static-tutorial-events'
import { tutorialEnableConfig } from './tutorial-enable-config'
import { sitAndGoConfig } from './static-sit-and-go-config'
import { myCareerConfig } from './static-my-career-config'
import { emojiConfig } from './static-emoji-config'
import { throwableConfig } from './static-throwable-config'
import { ngeSelectedEnvConfig, ngeEnvConfig } from './static-nge-env-config'
import { userAvatarConfig } from './static-user-avatar-config'
import { snowfallConfig } from './snowfall-config'
import { sessionConfig } from './session-config'
import { achievementsConfig } from './achievements-config'
import { specialSeriesConfig } from './special-series-config'
import { gameTableComponentsConfig } from './game-table-components-config'
import { supportConfig } from './static-support-config'
import { handReplayerConfig } from './hand-replayer-config'
import { rabbitCardsConfig } from './static-rabbit-cards-config'
import { missionsConfig } from './static-missions-config'
import { gameSettingsConfig } from './static-game-settings-config'
import { joinWaitListConfig } from './static-join-waitlist-config'
import { superHoldemGameConfig } from './super-holdem-game-config'
import { highlightCardsConfig } from './highlight-cards-config'
import { gameTableConfig } from './game-table-config'
import { notificationConfig } from './notification-config'
import { badBeatCounterConfig } from './bad-beat-counter-config'
import { gameAllConfig } from './game-all-config'
import { bottomTabsConfig } from './bottom-tabs-config'
import { homeMusicConfig } from './static-home-music-config'

import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { plotlineConfig } from './static-plotline-config'
import { pokerRushConfig } from "./static-poker-config"
import { pokerTvConfig } from './poker-tv-config'
import { facebookPictureConfig } from './facebook-picture-config'
import { ofcGameConfig } from './ofc-game-config'
import { ofcRewardsConfig } from './ofc-rewards-config'
import { appReviewConfig } from './app-review-config'
import { raiseABugConfig } from './raise-a-bug-config'
import { splashThePotConfig } from './splash-the-pot-config'
import { parseBool } from '@baazi-games/js-common-utils'

export const AppStaticConfigData = {
  achievementsConfig,
  allinOrFoldGameConfig,
  apiErrorConfig,
  appInboxConfig,
  appReviewConfig,
  baseHomeConfig: {
    homeConfig,
    homeBanners: {},
  },
  biometricsConfig,
  bottomTabsConfig,
  cashGameConfig,
  cashierConfig,
  chatConfig,
  emojiConfig,
  fastGameConfig,
  freeAppConfig,
  fullHomeConfig: {
    homeConfig,
    homeBanners: {},
  },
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
  ngeSelectedEnvConfig,
  notificationConfig,
  plotlineConfig,
  pokerRushConfig,
  practiceGamesConfig,
  privateTableConfig,
  rabbitCardsConfig,
  registerScreenConfig,
  responsibleGamingConfig,
  satelliteDescriptionConfig,
  sessionConfig,
  sitAndGoConfig,
  snowfallConfig,
  socialMediaConfig,
  specialSeriesConfig,
  specialThemeAnthemConfig,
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
  ofcGameConfig,
  ofcRewardsConfig,
  raiseABugConfig,
  splashThePotConfig
}

export enum AppTheme {
  DEFAULT = 'default',
  LIGHT = 'light',
  DARK = 'dark',
}

const staticConfigActions = (self) => ({
  fetchConfig: flow(function* (segmentKey = DEFAULT_SEGMENT_KEY) {
    try {

      const response = yield Api.getAppStaticConfig({ segmentKey, isRelease: Device.isRelease })
      const data = response?.msg
      if (data) {

        self.moreConfig = data.moreConfig || AppStaticConfigData.moreConfig
        self.bottomTabsConfig = data.bottomTabsConfig || AppStaticConfigData.bottomTabsConfig
        self.homeFaqConfig = data.homeFaqConfig || AppStaticConfigData.homeFaqConfig
        self.supportConfig = data.supportConfig || AppStaticConfigData.supportConfig
        self.appInboxConfig = data.appInboxConfig || AppStaticConfigData.appInboxConfig

        if (data.appReviewConfig) self.appReviewConfig = data.appReviewConfig

        if (data.sessionConfig) self.sessionConfig = data.sessionConfig

        if (data.registerScreenConfig) self.registerScreenConfig = data.registerScreenConfig

        if (data.chatConfig) self.chatConfig = data.chatConfig

        if (data.cashierConfig) self.cashierConfig = data.cashierConfig

        if (data.kycConfig) self.kycConfig = data.kycConfig

        if (data.satelliteDescriptionConfig) self.satelliteDescriptionConfig = data.satelliteDescriptionConfig

        if (data.leaderboardConfig) self.leaderboardConfig = data.leaderboardConfig

        if (data.freeAppConfig) self.freeAppConfig = data.freeAppConfig

        if (data.specialThemeAnthemConfig) self.specialThemeAnthemConfig = data.specialThemeAnthemConfig

        if (data.loaderConfig) self.loaderConfig = data.loaderConfig

        if (data.fastGameConfig) self.fastGameConfig = data.fastGameConfig

        if (data.tournamentConfig) self.tournamentConfig = data.tournamentConfig

        if (data.allinOrFoldGameConfig) self.allinOrFoldGameConfig = data.allinOrFoldGameConfig

        if (data.practiceGamesConfig) self.practiceGamesConfig = data.practiceGamesConfig

        if (data.sitAndGoConfig) self.sitAndGoConfig = data.sitAndGoConfig

        if (data.cashGameConfig) self.cashGameConfig = data.cashGameConfig

        if (data.biometricsConfig) self.biometricsConfig = data.biometricsConfig

        if (data.homeVideoConfig) self.homeVideoConfig = data.homeVideoConfig

        if (data.learnVideoConfig) self.learnVideoConfig = data.learnVideoConfig

        if (data.responsibleGamingConfig) self.responsibleGamingConfig = data.responsibleGamingConfig

        if (data.privateTableConfig) self.privateTableConfig = data.privateTableConfig

        if (data.tutorialConfig) self.tutorialConfig = data.tutorialConfig

        if (data.tutorialEnableConfig) self.tutorialEnableConfig = data.tutorialEnableConfig

        if (data.tutorialUsersData) self.tutorialUsersData = data.tutorialUsersData

        if (data.myCareerConfig) self.myCareerConfig = data.myCareerConfig

        if (data.emojiConfig) self.emojiConfig = data.emojiConfig

        if (data.throwableConfig) self.throwableConfig = data.throwableConfig

        if (data.userAvatarConfig) self.userAvatarConfig = data.userAvatarConfig

        if (data.achievementsConfig) self.achievementsConfig = data.achievementsConfig

        if (data.specialSeriesConfig) self.specialSeriesConfig = data.specialSeriesConfig

        if (data.handReplayerConfig) self.handReplayerConfig = data.handReplayerConfig

        if (data.rabbitCardsConfig) self.rabbitCardsConfig = data.rabbitCardsConfig

        if (data.gameSettingsConfig) self.gameSettingsConfig = data.gameSettingsConfig

        if (data.missionsConfig) self.missionsConfig = data.missionsConfig

        if (data.ngeEnvConfig) self.ngeEnvConfig = data.ngeEnvConfig

        if (data.joinWaitListConfig) self.joinWaitListConfig = data.joinWaitListConfig

        if (data.superHoldemGameConfig) self.superHoldemGameConfig = data.superHoldemGameConfig

        if (data.gameTableConfig) self.gameTableConfig = data.gameTableConfig

        if (data.highlightCardsConfig) self.highlightCardsConfig = data.highlightCardsConfig

        if (data.plotlineConfig) self.plotlineConfig = data.plotlineConfig

        if (data.pokerRushConfig) self.pokerRushConfig = data.pokerRushConfig

        if (data.badBeatCounterConfig) self.badBeatCounterConfig = data.badBeatCounterConfig

        if (data.gameAllConfig) self.gameAllConfig = data.gameAllConfig

        if (data.pokerTvConfig) self.pokerTvConfig = data.pokerTvConfig

        if (data.facebookPictureConfig) self.facebookPictureConfig = data.facebookPictureConfig

        if (data.homeMusicConfig) self.homeMusicConfig = data.homeMusicConfig

        if (data.ofcGameConfig) self.ofcGameConfig = data.ofcGameConfig

        if (data.ofcRewardsConfig) self.ofcRewardsConfig = data.ofcRewardsConfig

        if (data.raiseABugConfig) self.raiseABugConfig = data.raiseABugConfig

        if (data.splashThePotConfig) self.splashThePotConfig = data.splashThePotConfig

        const homeConfig = data.homeConfig

        if (homeConfig?.sections) {
          const sections = [...homeConfig.sections].map((section) => {
            return section
          })
          if (self.leaderboardConfig.showBannerOnHome) {
            sections.push({
              order: self.leaderboardConfig.homeBannerOrder,
              key: self.leaderboardConfig.key,
            })
          }
          sections.sort((a, b) => a.order - b.order)
          self.homeConfig = { ...homeConfig, sections }
        }
      }
    } catch (err) {
      ErrorHandler.log(`Fetch static app config: ${err}`)
    }
  }),

  fetchErrorsConfig: flow(function* (segmentKey = DEFAULT_SEGMENT_KEY) {
    try {
      const response = yield Api.getErrorsConfig({ segmentKey, isRelease: Device.isRelease })
      const data = response?.msg
      if (data) {
        self.apiErrorConfig = data
      }
    } catch (err) {
      ErrorHandler.log(`Fetch static app error config: ${err}`)
    }
  }),

  fetchDefaultAppStaticConfig: flow(function* () {
    yield Promise.all([
      new Promise((resolve) => self.fetchConfig(DEFAULT_SEGMENT_KEY).then(resolve)),
      new Promise((resolve) => self.rootStore.AppConfigStore.fetchConfig(DEFAULT_SEGMENT_KEY).then(resolve)),
    ])
    if (Device.isFull) {
      self.fetchErrorsConfig(DEFAULT_SEGMENT_KEY)
    }
    self.baseHomeConfig = {
      homeConfig: self.homeConfig,
      homeBanners: self.rootStore.AppConfigStore.homeBanners,
    }
    self.isDefaultConfigFetched = true
  }),

  fetchAppStaticConfig: flow(function* (force = false, forceFetchSegmentKey = '') {
    try {
      if (!self.isDefaultConfigFetched || force) {
        yield self.fetchDefaultAppStaticConfig()
      }

      if (Device.isFull) {
        const localUserSegment = self.rootStore?.AppStateStore?.userSessionType
        const cleverTapUserSegment = yield CleverTap.getCTUserSegment()
        const finalUserSegment = forceFetchSegmentKey || cleverTapUserSegment || localUserSegment || self.rootStore.AppConfigStore.userSegmentKey
        Logger.info(JSON.stringify({ localUserSegment, cleverTapUserSegment, finalUserSegment }, null, 2))
        self.rootStore.AppConfigStore.updateUserSegment(finalUserSegment)
        if (finalUserSegment && finalUserSegment !== DEFAULT_SEGMENT_KEY && (self.lastFetchedConfig !== finalUserSegment || force)) {
          self.lastFetchedConfig = finalUserSegment
          yield Promise.all([
            new Promise((resolve) => self.fetchConfig(finalUserSegment).then(resolve)),
            new Promise((resolve) => self.rootStore.AppConfigStore.fetchConfig(finalUserSegment).then(resolve)),
          ])
        }
      }
      self.fullHomeConfig = {
        homeConfig: { ...self.baseHomeConfig.homeConfig, ...self.homeConfig },
        homeBanners: { ...self.baseHomeConfig.homeBanners, ...self.rootStore.AppConfigStore.homeBanners },
      }
    } catch (err) {
      ErrorHandler.log(`'[fetchAppStaticConfig_error]': ${err}`)
      self.fullHomeConfig = self.baseHomeConfig
    }
  }),

  getErrorText: function (error: { message: string; code: string }, defaultErrorMessage = '') {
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

  getMSiteConfig: flow(function* (mSiteConfigFileName) {
    try {
      const response = yield Api.getMSiteStaticConfig({ mSiteConfigFileName })
      const data = response?.msg
      return data
    } catch (err) {
      ErrorHandler.log(`Fetch static MSite config: ${err}`)
    }
  }),

  isOutsEnabled: function (isNewGameEngine: boolean): boolean {
    return isNewGameEngine ? parseBool(self.gameTableConfig.equityConfig?.ngeOutsEnabled) : parseBool(self.gameTableConfig.equityConfig?.ogeOutsEnabled)
  },
})

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    achievementsConfig: types.frozen<any>(AppStaticConfigData.achievementsConfig),
    allinOrFoldGameConfig: types.frozen<any>(AppStaticConfigData.allinOrFoldGameConfig),
    appInboxConfig: types.frozen<any>(AppStaticConfigData.appInboxConfig),
    appReviewConfig: types.frozen<any>(AppStaticConfigData.appReviewConfig),
    apiErrorConfig: types.frozen<any>(AppStaticConfigData.apiErrorConfig),
    appTheme: types.optional(
      types.enumeration(Object.values(AppTheme)),
      Device.isFull ? AppTheme.DEFAULT : Device.isFree ? AppTheme.DARK : AppTheme.LIGHT,
    ),
    baseHomeConfig: types.frozen<any>(AppStaticConfigData.baseHomeConfig),
    biometricsConfig: types.frozen<any>(AppStaticConfigData.biometricsConfig),
    bottomTabsConfig: types.frozen<any>(AppStaticConfigData.bottomTabsConfig),
    cashGameConfig: types.frozen<any>(AppStaticConfigData.cashGameConfig),
    cashierConfig: types.frozen<any>(AppStaticConfigData.cashierConfig),
    chatConfig: types.frozen<any>(AppStaticConfigData.chatConfig),
    drawerStatus: types.optional(types.string, 'closed'),
    emojiConfig: types.frozen<any>(AppStaticConfigData.emojiConfig),
    fastGameConfig: types.frozen<any>(AppStaticConfigData.fastGameConfig),
    freeAppConfig: types.frozen<any>(AppStaticConfigData.freeAppConfig),
    fullHomeConfig: types.frozen<any>(AppStaticConfigData.fullHomeConfig),
    gameAllConfig: types.frozen<any>(AppStaticConfigData.gameAllConfig),
    gameSettingsConfig: types.frozen<any>(AppStaticConfigData.gameSettingsConfig),
    gameTableComponentsConfig: types.frozen<any>(AppStaticConfigData.gameTableComponentsConfig),
    gameTableConfig: types.frozen<any>(AppStaticConfigData.gameTableConfig),
    handReplayerConfig: types.frozen<any>(AppStaticConfigData.handReplayerConfig),
    highlightCardsConfig: types.frozen<any>(AppStaticConfigData.highlightCardsConfig),
    homeConfig: types.frozen<any>(AppStaticConfigData.homeConfig),
    homeFaqConfig: types.frozen<any>(AppStaticConfigData.homeFaqConfig),
    homeVideoConfig: types.frozen<any>(AppStaticConfigData.homeVideoConfig),
    joinWaitListConfig: types.frozen<any>(AppStaticConfigData.joinWaitListConfig),
    kycConfig: types.frozen<any>(AppStaticConfigData.kycConfig),
    leaderboardConfig: types.frozen<any>(AppStaticConfigData.leaderboardConfig),
    learnVideoConfig: types.frozen<any>(AppStaticConfigData.learnVideoConfig),
    loaderConfig: types.frozen<any>(AppStaticConfigData.loaderConfig),
    missionsConfig: types.frozen<any>(AppStaticConfigData.missionsConfig),
    moreConfig: types.frozen<any>(AppStaticConfigData.moreConfig),
    myCareerConfig: types.frozen<any>(AppStaticConfigData.myCareerConfig),
    ngeEnvConfig: types.frozen<any>(AppStaticConfigData.ngeEnvConfig),
    ngeSelectedEnvConfig: types.frozen(AppStaticConfigData.ngeSelectedEnvConfig),
    notificationConfig: types.frozen<any>(AppStaticConfigData.notificationConfig),
    optionsOpen: types.optional(types.boolean, true),
    plotlineConfig: types.frozen<any>(AppStaticConfigData.plotlineConfig),
    pokerRushConfig: types.frozen<any>(AppStaticConfigData.pokerRushConfig),
    practiceGamesConfig: types.frozen<any>(AppStaticConfigData.practiceGamesConfig),
    privateTableConfig: types.frozen<any>(AppStaticConfigData.privateTableConfig),
    rabbitCardsConfig: types.frozen<any>(AppStaticConfigData.rabbitCardsConfig),
    registerScreenConfig: types.frozen<any>(AppStaticConfigData.registerScreenConfig),
    raiseABugConfig: types.frozen<any>(AppStaticConfigData.raiseABugConfig),
    responsibleGamingConfig: types.frozen<any>(AppStaticConfigData.responsibleGamingConfig),
    satelliteDescriptionConfig: types.frozen<any>(AppStaticConfigData.satelliteDescriptionConfig),
    sessionConfig: types.frozen<any>(AppStaticConfigData.sessionConfig),
    sitAndGoConfig: types.frozen<any>(AppStaticConfigData.sitAndGoConfig),
    snowfallConfig: types.frozen<any>(AppStaticConfigData.snowfallConfig),
    socialMediaConfig: types.frozen<any>(AppStaticConfigData.socialMediaConfig),
    specialSeriesConfig: types.frozen<any>(AppStaticConfigData.specialSeriesConfig),
    specialThemeAnthemConfig: types.frozen<any>(AppStaticConfigData.specialThemeAnthemConfig),
    superHoldemGameConfig: types.frozen<any>(AppStaticConfigData.superHoldemGameConfig),
    supportConfig: types.frozen<any>(AppStaticConfigData.supportConfig),
    throwableConfig: types.frozen<any>(AppStaticConfigData.throwableConfig),
    tournamentConfig: types.frozen<any>(AppStaticConfigData.tournamentConfig),
    tutorialConfig: types.frozen<any>(AppStaticConfigData.tutorialConfig),
    tutorialEnableConfig: types.frozen<any>(AppStaticConfigData.tutorialEnableConfig),
    tutorialUsersData: types.frozen<any>(AppStaticConfigData.tutorialUsersData),
    userAvatarConfig: types.frozen<any>(AppStaticConfigData.userAvatarConfig),
    badBeatCounterConfig: types.frozen<any>(AppStaticConfigData.badBeatCounterConfig),
    pokerTvConfig: types.frozen<any>(AppStaticConfigData.pokerTvConfig),
    facebookPictureConfig: types.frozen<any>(AppStaticConfigData.facebookPictureConfig),
    homeMusicConfig: types.frozen<any>(AppStaticConfigData.homeMusicConfig),
    ofcGameConfig: types.frozen<any>(AppStaticConfigData.ofcGameConfig),
    ofcRewardsConfig: types.frozen<any>(AppStaticConfigData.ofcRewardsConfig),
    splashThePotConfig: types.frozen<any>(AppStaticConfigData.splashThePotConfig)
  })
  .volatile(() => ({
    isDefaultConfigFetched: false,
    lastFetchedConfig: '',
  }))
  .extend(withRootStore)
  .actions(staticConfigActions)
  .views((self) => ({
    get notificationShow() {
      return notificationConfig.notificationShow
    },

    get maxNotificationShowAttempts() {
      return notificationConfig.maxNotificationShowAttempts
    },

    get cashGameListTags() {
      let tableTags = {}
      if (self.cashGameConfig.tagsEnabled) {
        self.cashGameConfig?.tagInfo?.forEach(
          (tagInfoItem: { gameId: any; bigBlind: any; imageUrl: any; imageWidth: any; imageHeight: any }) => {
            const key = `${tagInfoItem?.gameId}_${tagInfoItem?.bigBlind}`
            tableTags = {
              ...tableTags,
              [key]: {
                imageUrl: tagInfoItem?.imageUrl,
                imageWidth: tagInfoItem?.imageWidth,
                imageHeight: tagInfoItem?.imageHeight,
              },
            }
          },
        )
      }
      return tableTags
    },

    get ofcListTags() {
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
                imageHeight: tagInfoItem?.imageHeight,
              },
            }
          },
        )
      }
      return tableTags
    },

    get cashGameFeatures() {
      let features = {}
      if (self.cashGameConfig?.features?.enabled) {
        self.cashGameConfig?.features?.featureConfig?.forEach(
          (featureItem: { gameId: any; bigBlind: any; lbPrize: any; rit: any; turbo: any; anonymous: any }) => {
            const key = `${featureItem?.gameId}_${featureItem?.bigBlind}`
            features = {
              ...features,
              [key]: {
                lbPrize: featureItem?.lbPrize,
                rit: featureItem?.rit,
                turbo: featureItem?.turbo,
                anonymous: featureItem?.anonymous,
              },
            }
          },
        )
      }
      return features
    },
    get isCashGameFeaturesEnabled() {
      return self.cashGameConfig?.features?.enabled
    },
    get cashGameBuyInPercent() {
      let buyInData = {}
      if (self.cashGameConfig.buyInEnabled) {
        self.cashGameConfig?.buyInInfo?.forEach((buyIn: { gameId: any; bigBlind: any; buyInPercent: any }) => {
          const key = `${buyIn?.gameId}_${buyIn?.bigBlind}`
          buyInData = {
            ...buyInData,
            [key]: buyIn.buyInPercent,
          }
        })
      }

      return buyInData
    },
    get playStoreHideDetails() {
      const approvedVersion = Device.isIOS ? self.freeAppConfig?.approvedVersionIOS : self.freeAppConfig?.approvedVersion
      return (
        !Device.isFull &&
        Device.isRelease &&
        satisfies(semverParse(config.VERSION_ROW).version, `> ${semverParse(approvedVersion).version}`)
      )
    },
    get bannedState() {
      return self.cashierConfig?.bannedState || AppStaticConfigData.cashierConfig.bannedState
    },
    get suggestedAddCashAmounts() {
      return self.cashierConfig?.suggestedAddCashAmounts || AppStaticConfigData.cashierConfig.suggestedAddCashAmounts
    },
    get chatPhrases() {
      return self.chatConfig?.chatPhrases || AppStaticConfigData.chatConfig.chatPhrases
    },
    get voiceMaxDuration() {
      return self.chatConfig?.voiceMaxDuration || AppStaticConfigData.chatConfig.voiceMaxDuration
    },
    get socialMedia() {
      return self.socialMediaConfig
    },
  }))
  .actions((self) => ({
    validateGameTableComponentsConfig: () => {
      const newKey = Object.keys(AppStaticConfigData.gameTableComponentsConfig).find((key) => {
        return self.gameTableComponentsConfig[key] === undefined
      })
      if (newKey) {
        self.gameTableComponentsConfig = AppStaticConfigData.gameTableComponentsConfig
      }
    },
    toggleRabbitCards: () => {
      self.rabbitCardsConfig = { ...self.rabbitCardsConfig, rabbitCardsEnabled: !self.rabbitCardsConfig.rabbitCardsEnabled }
    },
    toggleBuyInPreferences: () => {
      self.gameSettingsConfig = { ...self.gameSettingsConfig, buyInPreferencesEnabled: !self.gameSettingsConfig.buyInPreferencesEnabled }
    },
    toggleDefaultBuyIn: () => {
      self.gameSettingsConfig = { ...self.gameSettingsConfig, defaultBuyinEnabled: !self.gameSettingsConfig.defaultBuyinEnabled }
    },
    toggleAutoTopUp: () => {
      self.gameSettingsConfig = { ...self.gameSettingsConfig, autoTopUpEnabled: !self.gameSettingsConfig.autoTopUpEnabled }
    },
    toggleAllinOrFoldGame: () => {
      self.allinOrFoldGameConfig = {
        ...self.allinOrFoldGameConfig,
        allinOrFoldGameEnabled: !self.allinOrFoldGameConfig.allinOrFoldGameEnabled,
      }
    },
    toggleBiometrics: () => {
      self.biometricsConfig = {
        enabled: !self.biometricsConfig.enabled,
        force: self.biometricsConfig.enabled ? false : self.biometricsConfig.force,
      }
      if (!self.biometricsConfig.enabled) {
        self.rootStore.BiometricsStore.toggleBiometrics(false, false)
      }
    },
    toggleSuperHoldemGame: () => {
      self.superHoldemGameConfig = { ...self.superHoldemGameConfig, superHoldemEnabled: !self.superHoldemGameConfig.superHoldemEnabled }
    },
    toggleForceBiometrics: () => {
      self.biometricsConfig = {
        enabled: !self.biometricsConfig.force ? true : self.biometricsConfig.enabled,
        force: !self.biometricsConfig.force,
      }
    },
    setNgeEnv: (env: string) => {
      self.ngeSelectedEnvConfig = { ...self.ngeSelectedEnvConfig, env }
    },
  }))
  .actions((self) => ({
    setAppTheme: (theme: AppTheme) => {
      self.appTheme = theme
    },
    toggleOptionsOpen: () => {
      self.optionsOpen = !self.optionsOpen
    },

    setDrawerStatus: (status: string) => {
      self.drawerStatus = status
    },

    toggleEnableTutorial: () => {
      self.tutorialEnableConfig = { enableTutorial: !self.tutorialEnableConfig.enableTutorial }
    },

    togglePrivateGames: () => {
      self.privateTableConfig = { ...self.privateTableConfig, ngePrivateGamesEnabled: !self.privateTableConfig.ngePrivateGamesEnabled }
    },

    toggleNpsEnable: () => {
      self.specialSeriesConfig = { ...self.specialSeriesConfig, specialSeriesEnabled: !self.specialSeriesConfig.specialSeriesEnabled }
    },

    toggleGameTableComponents: (componentName: string) => {
      self.gameTableComponentsConfig = {
        ...self.gameTableComponentsConfig,
        [componentName]: !self.gameTableComponentsConfig[componentName],
      }
    },
  }))
