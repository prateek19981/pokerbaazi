import { camelCase } from 'lodash'
import { types, flow } from 'mobx-state-tree'

import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'

import { Api, CleverTap, Logger, Sentry } from '@services'
import { config } from '@config'
import { Device } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'

import { chatConfig } from './static-chat-config'
import { homeFaqConfig } from './static-home-faq-config'
import { cashierConfig } from './static-cashier-config'
import { registerScreenConfig } from './static-auth-config'
import { socialMediaConfig } from './social-media-config'
import { mainBannersDefault } from './static-banners-config'
import { homeConfig } from './static-home-config'
import { apiErrorConfig } from './static-api-error-config'
import { specialThemeAnthemConfig } from './special-theme-anthem-config'
import { satelliteDescriptionConfig } from './static-satellite-tourney-config'
import { kycConfig } from './static-kyc-config'
import { loaderConfig } from './static-loader-config'
import { moreConfig } from './static-more-config'
import { leaderboardConfig } from './static-leaderboard-config'
import { ftdHomeTileConfig } from './ftd-home-tile'
import { zoomGameConfig } from './static-zoom-game-config'
import { allinOrFoldGameConfig } from './allin-fold-game-config'
import { rewardsConfig } from './static-rewards-config'
import { biometricsConfig } from './static-biometrics-config'
import { practiceGamesConfig } from './static-practice-games-config'
import { cashGameConfig } from './cash-game-config'
import { homeVideoConfig } from './home-video-config'
import { learnVideoConfig } from './learn-video-config'
import { updateUsernameConfig } from './static-update-username-config'
import { howToPlayPokerTileConfig } from './how-to-play-poker-tile-config'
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
import { personalisedTargetHomeConfig } from './personalised-target-home-config'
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
import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { plotlineConfig } from './static-plotline-config'

export const AppStaticConfigData = {
  chatConfig,
  cashierConfig,
  registerScreenConfig,
  mainBannersDefault,
  apiErrorConfig,
  socialMediaConfig,
  specialThemeAnthemConfig,
  satelliteDescriptionConfig,
  kycConfig,
  homeConfig,
  fullHomeConfig: {
    homeConfig,
    homeBanners: {},
  },
  baseHomeConfig: {
    homeConfig,
    homeBanners: {},
  },
  loaderConfig,
  moreConfig,
  leaderboardConfig,
  ftdHomeTileConfig,
  zoomGameConfig,
  allinOrFoldGameConfig,
  rewardsConfig,
  biometricsConfig,
  practiceGamesConfig,
  sitAndGoConfig,
  cashGameConfig,
  homeVideoConfig,
  learnVideoConfig,
  updateUsernameConfig,
  howToPlayPokerTileConfig,
  freeAppConfig,
  responsibleGamingConfig,
  privateTableConfig,
  tutorialConfig,
  tutorialEnableConfig,
  tutorialUsersData,
  myCareerConfig,
  emojiConfig,
  throwableConfig,
  userAvatarConfig,
  ngeSelectedEnvConfig,
  personalisedTargetHomeConfig,
  snowfallConfig,
  sessionConfig,
  homeFaqConfig,
  achievementsConfig,
  specialSeriesConfig,
  gameTableComponentsConfig,
  handReplayerConfig,
  supportConfig,
  rabbitCardsConfig,
  missionsConfig,
  gameSettingsConfig,
  ngeEnvConfig,
  joinWaitListConfig,
  superHoldemGameConfig,
  highlightCardsConfig,
  notificationConfig,
  gameTableConfig,
  plotlineConfig,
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
        self.moreConfig = AppStaticConfigData.moreConfig

        if (data.apiErrorConfig) self.apiErrorConfig = data.apiErrorConfig

        if (data.sessionConfig) self.sessionConfig = data.sessionConfig

        if (data.registerScreenConfig) self.registerScreenConfig = data.registerScreenConfig

        if (data.chatConfig) self.chatConfig = data.chatConfig

        if (data.cashierConfig) self.cashierConfig = data.cashierConfig

        if (data.kycConfig) self.kycConfig = data.kycConfig

        if (data.satelliteDescriptionConfig) self.satelliteDescriptionConfig = data.satelliteDescriptionConfig

        if (data.leaderboardConfig) self.leaderboardConfig = data.leaderboardConfig

        if (data.ftdHomeTileConfig) self.ftdHomeTileConfig = data.ftdHomeTileConfig

        if (data.howToPlayPokerTileConfig) self.howToPlayPokerTileConfig = data.howToPlayPokerTileConfig

        if (data.freeAppConfig) self.freeAppConfig = data.freeAppConfig

        if (data.updateUsernameConfig) self.updateUsernameConfig = data.updateUsernameConfig

        if (data.specialThemeAnthemConfig) self.specialThemeAnthemConfig = data.specialThemeAnthemConfig

        if (data.loaderConfig) self.loaderConfig = data.loaderConfig

        if (data.zoomGameConfig) self.zoomGameConfig = data.zoomGameConfig

        if (data.allinOrFoldGameConfig) self.allinOrFoldGameConfig = data.allinOrFoldGameConfig

        if (data.rewardsConfig) self.rewardsConfig = data.rewardsConfig

        if (data.practiceGamesConfig) self.practiceGamesConfig = data.practiceGamesConfig

        if (data.sitAndGoConfig) self.sitAndGoConfig = data.sitAndGoConfig

        if (data.cashGameConfig) self.cashGameConfig = data.cashGameConfig

        if (data.biometricsConfig) self.biometricsConfig = data.biometricsConfig

        if (data.supportConfig) self.supportConfig = data.supportConfig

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

        if (data.homeFaqConfig) self.homeFaqConfig = data.homeFaqConfig

        if (data.achievementsConfig) self.achievementsConfig = data.achievementsConfig

        if (data.specialSeriesConfig) self.specialSeriesConfig = data.specialSeriesConfig

        if (data.handReplayerConfig) self.handReplayerConfig = data.handReplayerConfig

        if (data.rabbitCardsConfig) self.rabbitCardsConfig = data.rabbitCardsConfig

        if (data.gameSettingsConfig) self.gameSettingsConfig = data.gameSettingsConfig

        if (data.moreConfig) self.moreConfig = data.moreConfig

        if (data.missionsConfig) self.missionsConfig = data.missionsConfig

        if (data.ngeEnvConfig) self.ngeEnvConfig = data.ngeEnvConfig

        if (data.joinWaitListConfig) self.joinWaitListConfig = data.joinWaitListConfig

        if (data.superHoldemGameConfig) self.superHoldemGameConfig = data.superHoldemGameConfig

        if (data.gameTableConfig) self.gameTableConfig = data.gameTableConfig

        if (data.highlightCardsConfig) self.highlightCardsConfig = data.highlightCardsConfig

        if (data.plotlineConfig) self.plotlineConfig = data.plotlineConfig

        const homeConfig = data.homeConfig

        if (homeConfig) {
          const sections = [...homeConfig.sections].map((section) => {
            return section
          })
          if (self.leaderboardConfig.showBannerOnHome) {
            sections.push({
              order: self.leaderboardConfig.homeBannerOrder,
              key: self.leaderboardConfig.key,
            })
          }
          if (self.ftdHomeTileConfig.showBannerOnHome) {
            sections.push({
              order: self.ftdHomeTileConfig.homeBannerOrder,
              key: self.ftdHomeTileConfig.key,
            })
          }
          if (self.updateUsernameConfig.showBannerOnHome) {
            sections.push({ order: self.updateUsernameConfig.homeBannerOrder, key: self.updateUsernameConfig.key })
          }
          if (self.howToPlayPokerTileConfig.showBannerOnHome) {
            sections.push({ order: self.howToPlayPokerTileConfig.homeBannerOrder, key: self.howToPlayPokerTileConfig.key })
          }
          if (self.personalisedTargetHomeConfig) {
            sections.push({ order: self.personalisedTargetHomeConfig.homeBannerOrder, key: self.personalisedTargetHomeConfig.key })
          }
          if (self.missionsConfig.homeScreenBanner) {
            sections.push({ order: self.missionsConfig.homeScreenBanner.homeBannerOrder, key: self.missionsConfig.homeScreenBanner.key })
          }
          sections.sort((a, b) => a.order - b.order)
          self.homeConfig = { ...homeConfig, sections }
        }
      }
    } catch (err) {
      Sentry.log(`Fetch static app config: ${err}`)
    }
  }),

  fetchDefaultAppStaticConfig: flow(function* () {
    yield Promise.all([
      new Promise((resolve) => self.fetchConfig(DEFAULT_SEGMENT_KEY).then(resolve)),
      new Promise((resolve) => self.rootStore.AppConfigStore.fetchConfig(DEFAULT_SEGMENT_KEY).then(resolve)),
    ])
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
        const finalUserSegment =
          forceFetchSegmentKey || cleverTapUserSegment || localUserSegment || self.rootStore.AppConfigStore.userSegmentKey
        Logger.info(JSON.stringify({ localUserSegment, cleverTapUserSegment, finalUserSegment }, null, 2))
        self.rootStore.AppConfigStore.updateUserSegment(finalUserSegment)
        if (finalUserSegment && finalUserSegment !== DEFAULT_SEGMENT_KEY) {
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
      Sentry.log(`'[fetchAppStaticConfig_error]': ${err}`)
      Logger.error('fetchAppStaticConfig_error', err)
      self.fullHomeConfig = self.baseHomeConfig
    }
  }),

  getErrorText: function (error, defaultErrorMessage = '') {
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
})

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    mainBanners: types.frozen(AppStaticConfigData.mainBannersDefault),
    registerScreenConfig: types.frozen<any>(AppStaticConfigData.registerScreenConfig),
    chatConfig: types.frozen<any>(AppStaticConfigData.chatConfig),
    cashierConfig: types.frozen<any>(AppStaticConfigData.cashierConfig),
    rewardsConfig: types.frozen(AppStaticConfigData.rewardsConfig),
    appTheme: types.optional(
      types.enumeration<AppTheme>(Object.values(AppTheme)),
      Device.isFull ? AppTheme.DEFAULT : Device.isFree ? AppTheme.DARK : AppTheme.LIGHT,
    ),
    apiErrorConfig: types.frozen<any>(AppStaticConfigData.apiErrorConfig),
    socialMediaConfig: types.frozen<any>(AppStaticConfigData.socialMediaConfig),
    specialThemeAnthemConfig: types.frozen<any>(AppStaticConfigData.specialThemeAnthemConfig),
    satelliteDescriptionConfig: types.frozen<any>(AppStaticConfigData.satelliteDescriptionConfig),
    kycConfig: types.frozen<any>(AppStaticConfigData.kycConfig),
    homeConfig: types.frozen<any>(AppStaticConfigData.homeConfig),
    fullHomeConfig: types.frozen<any>(AppStaticConfigData.fullHomeConfig),
    baseHomeConfig: types.frozen<any>(AppStaticConfigData.baseHomeConfig),
    loaderConfig: types.frozen<any>(AppStaticConfigData.loaderConfig),
    moreConfig: types.frozen<any>(AppStaticConfigData.moreConfig),
    leaderboardConfig: types.frozen<any>(AppStaticConfigData.leaderboardConfig),
    ftdHomeTileConfig: types.frozen<any>(AppStaticConfigData.ftdHomeTileConfig),
    howToPlayPokerTileConfig: types.frozen<any>(AppStaticConfigData.howToPlayPokerTileConfig),
    freeAppConfig: types.frozen<any>(AppStaticConfigData.freeAppConfig),
    zoomGameConfig: types.frozen<any>(AppStaticConfigData.zoomGameConfig),
    allinOrFoldGameConfig: types.frozen<any>(AppStaticConfigData.allinOrFoldGameConfig),
    biometricsConfig: types.frozen<any>(AppStaticConfigData.biometricsConfig),
    practiceGamesConfig: types.frozen<any>(AppStaticConfigData.practiceGamesConfig),
    sitAndGoConfig: types.frozen<any>(AppStaticConfigData.sitAndGoConfig),
    cashGameConfig: types.frozen<any>(AppStaticConfigData.cashGameConfig),
    homeVideoConfig: types.frozen<any>(AppStaticConfigData.homeVideoConfig),
    learnVideoConfig: types.frozen<any>(AppStaticConfigData.learnVideoConfig),
    updateUsernameConfig: types.frozen<any>(AppStaticConfigData.updateUsernameConfig),
    supportConfig: types.frozen<any>(AppStaticConfigData.supportConfig),
    responsibleGamingConfig: types.frozen<any>(AppStaticConfigData.responsibleGamingConfig),
    optionsOpen: types.optional(types.boolean, true),
    drawerStatus: types.optional(types.string, 'closed'),
    privateTableConfig: types.frozen<any>(AppStaticConfigData.privateTableConfig),
    tutorialConfig: types.frozen<any>(AppStaticConfigData.tutorialConfig),
    tutorialUsersData: types.frozen<any>(AppStaticConfigData.tutorialUsersData),
    myCareerConfig: types.frozen<any>(AppStaticConfigData.myCareerConfig),
    emojiConfig: types.frozen<any>(AppStaticConfigData.emojiConfig),
    throwableConfig: types.frozen<any>(AppStaticConfigData.throwableConfig),
    userAvatarConfig: types.frozen<any>(AppStaticConfigData.userAvatarConfig),
    ngeSelectedEnvConfig: types.frozen(AppStaticConfigData.ngeSelectedEnvConfig),
    personalisedTargetHomeConfig: types.frozen<any>(AppStaticConfigData.personalisedTargetHomeConfig),
    sessionConfig: types.frozen<any>(AppStaticConfigData.sessionConfig),
    snowfallConfig: types.frozen<any>(AppStaticConfigData.snowfallConfig),
    homeFaqConfig: types.frozen<any>(AppStaticConfigData.homeFaqConfig),
    achievementsConfig: types.frozen<any>(AppStaticConfigData.achievementsConfig),
    tutorialEnableConfig: types.frozen<any>(AppStaticConfigData.tutorialEnableConfig),
    specialSeriesConfig: types.frozen<any>(AppStaticConfigData.specialSeriesConfig),
    gameTableComponentsConfig: types.frozen<any>(AppStaticConfigData.gameTableComponentsConfig),
    handReplayerConfig: types.frozen<any>(AppStaticConfigData.handReplayerConfig),
    rabbitCardsConfig: types.frozen<any>(AppStaticConfigData.rabbitCardsConfig),
    missionsConfig: types.frozen<any>(AppStaticConfigData.missionsConfig),
    gameSettingsConfig: types.frozen<any>(AppStaticConfigData.gameSettingsConfig),
    ngeEnvConfig: types.frozen<any>(AppStaticConfigData.ngeEnvConfig),
    joinWaitListConfig: types.frozen<any>(AppStaticConfigData.joinWaitListConfig),
    superHoldemGameConfig: types.frozen<any>(AppStaticConfigData.superHoldemGameConfig),
    highlightCardsConfig: types.frozen<any>(AppStaticConfigData.highlightCardsConfig),
    notificationConfig: types.frozen<any>(AppStaticConfigData.notificationConfig),
    gameTableConfig: types.frozen<any>(AppStaticConfigData.gameTableConfig),
    plotlineConfig: types.frozen<any>(AppStaticConfigData.plotlineConfig),
  })
  .volatile(() => ({
    isDefaultConfigFetched: false,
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
        self.cashGameConfig?.tagInfo?.forEach((tagInfoItem) => {
          const key = `${tagInfoItem?.gameId}_${tagInfoItem?.bigBlind}`
          tableTags = {
            ...tableTags,
            [key]: {
              imageUrl: tagInfoItem?.imageUrl,
              imageWidth: tagInfoItem?.imageWidth,
              imageHeight: tagInfoItem?.imageHeight,
            },
          }
        })
      }
      return tableTags
    },
    get cashGameFeatures() {
      let features = {}
      if (self.cashGameConfig?.features?.enabled) {
        self.cashGameConfig?.features?.featureConfig?.forEach((featureItem) => {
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
        })
      }
      return features
    },
    get isCashGameFeaturesEnabled() {
      return self.cashGameConfig?.features?.enabled
    },
    get cashGameBuyInPercent() {
      let buyInData = {}
      if (self.cashGameConfig.buyInEnabled) {
        self.cashGameConfig?.buyInInfo?.forEach((buyIn) => {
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
    get isLeaderboardWinningCommission() {
      return (self.leaderboardConfig?.leaderboardCommissionDiscontinueTimestamp || 0) > Date.now()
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
    toggleRewards: () => {
      self.rewardsConfig = { ...self.rewardsConfig, rewardsEnabled: !self.rewardsConfig.rewardsEnabled }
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
    toggleZoomGame: () => {
      self.zoomGameConfig = { ...self.zoomGameConfig, zoomGameEnabled: !self.zoomGameConfig.zoomGameEnabled }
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
