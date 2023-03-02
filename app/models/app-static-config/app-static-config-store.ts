import { camelCase } from 'lodash'
import { types, flow } from 'mobx-state-tree'

import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'

import { Api, CleverTap, Logger, Sentry } from '@services'
import { config } from '@config'
import { Device } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'

import { chatPhrases, voiceMaxDuration } from './static-chat-config'
import { homeFaqConfig } from './static-home-faq-config'
import { bannedState, suggestedAddCashAmounts } from './static-cashier-config'
import { registerScreenConfig } from './static-auth-config'
import { socialMedia } from './social-media-config'
import { mainBannersDefault } from './static-banners-config'
import { homeConfig } from './static-home-config'
import { apiErrorConfig } from './static-api-error-config'
import { specialThemeAnthemConfig } from './special-theme-anthem-config'
import { satelliteDescriptionConfig } from './static-satellite-tourney-config'
import { kycConfig } from './static-kyc-config'
import { loaderConfig } from './static-loader-config'
import { moreConfig } from './static-more-config'
import { moreFreeConfig } from './static-more-free-config'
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
import { chatBotConfig } from './static-chat-bot-config'
import { howToPlayPokerTileConfig } from './how-to-play-poker-tile-config'
import { freeAppConfig } from './free-app-config'
import { responsibleGamingConfig } from './responsible-gaming-config'
import { privateTableConfig } from './private-table-config'
import { tutorialUsersData, tutorialConfig } from './static-tutorial-events'
import { tutorialEnableConfig } from './tutorial-enable-config'
import { sitAndGoConfig } from './static-sit-and-go-config'
import { myCareerConfig } from './static-my-career-config'
import { emojiConfig } from './static-emoji-config'
import { uatConfig } from './static-uat-env-config'
import { userAvatarConfig } from './static-user-avatar-config'
import { personalisedTargetHomeConfig } from './personalised-target-home-config'
import { snowfallConfig } from './snowfall-config'
import { sessionConfig } from './session-config'
import { achievementsConfig } from './achievements-config'
import { npsConfig } from './nps-config'
import { DEFAULT_SEGMENT_KEY } from '../app-config'

export const AppStaticConfigData = {
  chatPhrases,
  voiceMaxDuration,
  bannedState,
  suggestedAddCashAmounts,
  registerScreenConfig,
  mainBannersDefault,
  apiErrorConfig,
  socialMedia,
  specialThemeAnthemConfig,
  satelliteDescriptionConfig,
  kycConfig,
  homeConfig,
  fullHomeConfig: {
    homeConfig,
    homeBanners: {}
  },
  baseHomeConfig: {
    homeConfig,
    homeBanners: {}
  },
  loaderConfig,
  moreConfig,
  moreFreeConfig,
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
  chatBotConfig,
  freeAppConfig,
  responsibleGamingConfig,
  privateTableConfig,
  tutorialConfig,
  tutorialEnableConfig,
  tutorialUsersData,
  myCareerConfig,
  emojiConfig,
  userAvatarConfig,
  uatConfig,
  personalisedTargetHomeConfig,
  snowfallConfig,
  sessionConfig,
  homeFaqConfig,
  achievementsConfig,
  npsConfig
}

const SocialMedia = types.model('SocialMedia', {
  key: types.string,
  title: types.string,
  imageUrl: types.string,
  redirectionUrl: types.string,
})

export enum AppTheme {
  DEFAULT = 'default',
  LIGHT = 'light',
  DARK = 'dark',
}

const staticConfigActions = (self) => ({

  fetchConfig: flow(function* (segmentKey = DEFAULT_SEGMENT_KEY) {
    try {
      self.tutorialConfig = AppStaticConfigData.tutorialConfig
      self.tutorialUsersData = AppStaticConfigData.tutorialUsersData
      self.achievementsConfig = AppStaticConfigData.achievementsConfig
      self.npsConfig = AppStaticConfigData.npsConfig

      const response = yield Api.getAppStaticConfig(segmentKey)
      const data = response?.msg

      if (data) {
        const { chatConfig, cashierConfig, socialLinkConfig } = data
        if (chatConfig?.chatPhrases) self.chatPhrases = chatConfig?.chatPhrases
        if (chatConfig?.voiceMaxDuration) self.voiceMaxDuration = chatConfig?.voiceMaxDuration
        if (cashierConfig?.bannedStates) self.bannedState = cashierConfig?.bannedStates
        if (cashierConfig?.suggestedAddCashAmounts) self.suggestedAddCashAmounts = cashierConfig?.suggestedAddCashAmounts
        if (socialLinkConfig) self.socialMedia = socialLinkConfig

        self.apiErrorMessages = data.apiErrorConfig || AppStaticConfigData.apiErrorConfig
        self.sessionConfig = data.sessionConfig || AppStaticConfigData.sessionConfig

        if (data.registerScreenConfig) self.registerScreenConfig = data.registerScreenConfig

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

        if (data.mainBannersConfig) self.mainBanners = data.mainBannersConfig

        if (data.biometricsConfig) self.biometricsConfig = data.biometricsConfig

        if (data.chatBotConfig) self.chatBotConfig = data.chatBotConfig

        if (data.homeVideoConfig) self.homeVideoConfig = data.homeVideoConfig

        if (data.learnVideoConfig) self.learnVideoConfig = data.learnVideoConfig

        if (data.responsibleGamingConfig) self.responsibleGamingConfig = data.responsibleGamingConfig

        if (data.privateTableConfig) self.privateTableConfig = data.privateTableConfig

        if (data.tutorialConfig) self.tutorialConfig = data.tutorialConfig

        if (data.tutorialEnableConfig) self.tutorialEnableConfig = data.tutorialEnableConfig

        if (data.tutorialUsersData) self.tutorialUsersData = data.tutorialUsersData

        if (data.myCareerConfig) self.myCareerConfig = data.myCareerConfig

        if (data.emojiConfig) self.emojiConfig = data.emojiConfig

        if (data.userAvatarConfig) self.userAvatarConfig = data.userAvatarConfig

        if (data.homeFaqConfig) self.homeFaqConfig = data.homeFaqConfig

        if (data.achievementsConfig) self.achievementsConfig = data.achievementsConfig

        if (data.npsConfig) self.npsConfig = data.npsConfig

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
      new Promise((resolve) => self.rootStore.AppConfigStore.fetchConfig(DEFAULT_SEGMENT_KEY).then(resolve))
    ])
    self.baseHomeConfig = {
      homeConfig: self.homeConfig,
      homeBanners: self.rootStore.AppConfigStore.homeBanners
    }
    self.isDefaultConfigFetched = true
  }),

  fetchAppStaticConfig: flow(function* (force = false, forceFetchSegmentKey = "") {
    try {
      if (!self.isDefaultConfigFetched || force) {
        yield self.fetchDefaultAppStaticConfig()
      }

      if (Device.isFull) {
        const localUserSegment = self.rootStore?.AppStateStore?.userSessionType
        const cleverTapUserSegment = yield CleverTap.getCTUserSegment()
        const finalUserSegment = forceFetchSegmentKey || cleverTapUserSegment || localUserSegment || self.rootStore.AppConfigStore.userSegmentKey
        Logger.info(JSON.stringify({
          localUserSegment,
          cleverTapUserSegment,
          finalUserSegment
        }, null, 2))
        self.rootStore.AppConfigStore.updateUserSegment(finalUserSegment)
        if (finalUserSegment && finalUserSegment !== DEFAULT_SEGMENT_KEY) {
          yield Promise.all([
            new Promise((resolve) => self.fetchConfig(finalUserSegment).then(resolve)),
            new Promise((resolve) => self.rootStore.AppConfigStore.fetchConfig(finalUserSegment).then(resolve))
          ])
        }
      }
      self.fullHomeConfig = {
        homeConfig: { ...self.baseHomeConfig.homeConfig, ...self.homeConfig },
        homeBanners: { ...self.baseHomeConfig.homeBanners, ...self.rootStore.AppConfigStore.homeBanners }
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
    const isCodeExistInJson = !!self.apiErrorMessages[errorCode]
    const errorJson = isCodeExistInJson
      ? self.apiErrorMessages[errorCode]
      : self.apiErrorMessages['defaultErrorMessages']
    return (
      isCodeExistInJson
        ? errorJson?.[message] || errorJson?.['fallbackMessage'] || ''
        : errorJson?.[defaultErrorMessage] || errorJson?.['fallbackMessage'] || ''
    ).replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID)
  },

  getMoreOptions: function () {
    self.moreConfig = Device.isFull ? moreConfig : moreFreeConfig
    return self.moreConfig
  },
})

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    chatPhrases: types.frozen<string[]>(AppStaticConfigData.chatPhrases),
    voiceMaxDuration: types.frozen<number>(AppStaticConfigData.voiceMaxDuration),
    bannedState: types.frozen<string[]>(AppStaticConfigData.bannedState),
    suggestedAddCashAmounts: types.frozen<number[]>(AppStaticConfigData.suggestedAddCashAmounts),
    mainBanners: types.frozen(AppStaticConfigData.mainBannersDefault),
    registerScreenConfig: types.frozen<any>(AppStaticConfigData.registerScreenConfig),
    rewardsConfig: types.frozen(AppStaticConfigData.rewardsConfig),
    darkThemeEnabled: types.optional(types.boolean, false),
    appTheme: types.optional(types.enumeration<AppTheme>(Object.values(AppTheme)), Device.isFull ? AppTheme.DEFAULT : (Device.isFree ? AppTheme.DARK : AppTheme.LIGHT)),
    apiErrorMessages: types.frozen<any>(AppStaticConfigData.apiErrorConfig),
    socialMedia: types.optional(types.array(SocialMedia), AppStaticConfigData.socialMedia),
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
    chatBotConfig: types.frozen<any>(AppStaticConfigData.chatBotConfig),
    responsibleGamingConfig: types.frozen<any>(AppStaticConfigData.responsibleGamingConfig),
    optionsOpen: types.optional(types.boolean, true),
    drawerStatus: types.optional(types.string, 'closed'),
    privateTableConfig: types.frozen<any>(AppStaticConfigData.privateTableConfig),
    tutorialConfig: types.frozen<any>(AppStaticConfigData.tutorialConfig),
    tutorialUsersData: types.frozen<any>(AppStaticConfigData.tutorialUsersData),
    myCareerConfig: types.frozen<any>(AppStaticConfigData.myCareerConfig),
    emojiConfig: types.frozen<any>(AppStaticConfigData.emojiConfig),
    userAvatarConfig: types.frozen<any>(AppStaticConfigData.userAvatarConfig),
    uatConfig: types.frozen(AppStaticConfigData.uatConfig),
    personalisedTargetHomeConfig: types.frozen<any>(AppStaticConfigData.personalisedTargetHomeConfig),
    sessionConfig: types.frozen<any>(AppStaticConfigData.sessionConfig),
    snowfallConfig: types.frozen<any>(AppStaticConfigData.snowfallConfig),
    homeFaqConfig: types.frozen<any>(AppStaticConfigData.homeFaqConfig),
    achievementsConfig: types.frozen<any>(AppStaticConfigData.achievementsConfig),
    tutorialEnableConfig: types.frozen<any>(AppStaticConfigData.tutorialEnableConfig),
    npsConfig: types.frozen<any>(AppStaticConfigData.npsConfig),

    blockTimeExtraEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.timeExtra),
    blockHandStrengthEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.handStrength),
    blockDetailsEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.details),
    blockRitEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.rit),
    blockBankChipsEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.moveChips),
    blockOpenCardsEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.openCards),
    blockDealersEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.dealer),
    blockDealCardsEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.dealCards),
    blockUserChipsEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.moveChips),
    blockPlayersEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.player),
    blockTimingsEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.timing),
    blockWinnersEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.winner),
    blockChatsBubbleEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.chatBubble),
    blockEmojisEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.emoji),
    blockStatusesEnabled: types.optional(types.boolean, config.ENABLED_BLOCKS.statuses),
  })
  .volatile(() => ({
    isDefaultConfigFetched: false
  }))
  .extend(withRootStore)
  .actions(staticConfigActions)
  .views((self) => ({
    get cashGameListTags() {
      let tableTags = {}
      if (self.cashGameConfig.tagsEnabled) {
        self.cashGameConfig?.tagInfo?.forEach(tagInfoItem => {
          const key = `${tagInfoItem?.gameId}_${tagInfoItem?.bigBlind}`
          tableTags = {
            ...tableTags,
            [key]: {
              imageUrl: tagInfoItem?.imageUrl,
              imageWidth: tagInfoItem?.imageWidth,
              imageHeight: tagInfoItem?.imageHeight
            }
          }
        })
      }
      return tableTags
    },
    get cashGameBuyInPercent() {
      let buyInData = {}
      if (self.cashGameConfig.buyInEnabled) {
        self.cashGameConfig?.buyInInfo?.forEach(buyIn => {
          const key = `${buyIn?.gameId}_${buyIn?.bigBlind}`
          buyInData = {
            ...buyInData,
            [key]: buyIn.buyInPercent
          }
        })
      }

      return buyInData
    },
    get playStoreHideDetails() {
      const approvedVersion = Device.isIOS ? self.freeAppConfig?.approvedVersionIOS : self.freeAppConfig?.approvedVersion
      return !Device.isFull && Device.isRelease && satisfies(semverParse(config.VERSION_ROW).version, `> ${semverParse(approvedVersion).version}`)
    },
    get newGameServerEnabled () {
      return self.zoomGameConfig.zoomGameEnabled || self.allinOrFoldGameConfig.allinOrFoldGameEnabled
    }
  }))
  .actions((self) => ({
    toggleRewards: () => {
      self.rewardsConfig = { ...self.rewardsConfig, rewardsEnabled: !self.rewardsConfig.rewardsEnabled }
    },
    toggleZoomGame: () => {
      self.zoomGameConfig = { ...self.zoomGameConfig, zoomGameEnabled: !self.zoomGameConfig.zoomGameEnabled }
    },
    toggleAllinOrFoldGame: () => {
      self.allinOrFoldGameConfig = { ...self.allinOrFoldGameConfig, allinOrFoldGameEnabled: !self.allinOrFoldGameConfig.allinOrFoldGameEnabled }
    },
    toggleBiometrics: () => {
      self.biometricsConfig = {
        enabled: !self.biometricsConfig.enabled,
        force: self.biometricsConfig.enabled ? false : self.biometricsConfig.force
      }
      if (!self.biometricsConfig.enabled) {
        self.rootStore.BiometricsStore.toggleBiometrics(false, false)
      }
    },
    toggleForceBiometrics: () => {
      self.biometricsConfig = {
        enabled: !self.biometricsConfig.force ? true : self.biometricsConfig.enabled,
        force: !self.biometricsConfig.force
      }
    },
    toggleUAT: () => {
      self.uatConfig = { ...self.uatConfig, uatEnabled: !self.uatConfig.uatEnabled }
    },
  }))
  .actions((self) => ({
    toggleDarkTheme: () => {
      self.darkThemeEnabled = !self.darkThemeEnabled
    },
    setAppTheme: (theme: AppTheme) => {
      self.appTheme = theme
    },
    toggleOptionsOpen: () => {
      self.optionsOpen = !self.optionsOpen
    },

    setDrawerStatus: (status: string) => {
      self.drawerStatus = status
    },

    toggleBlockTimeExtraEnabled: () => {
      self.blockTimeExtraEnabled = !self.blockTimeExtraEnabled
    },

    toggleBlockHandStrengthEnabled: () => {
      self.blockHandStrengthEnabled = !self.blockHandStrengthEnabled
    },

    toggleBlockDetailsEnabled: () => {
      self.blockDetailsEnabled = !self.blockDetailsEnabled
    },

    toggleBlockRitEnabled: () => {
      self.blockRitEnabled = !self.blockRitEnabled
    },

    toggleBlockBankChipsEnabled: () => {
      self.blockBankChipsEnabled = !self.blockBankChipsEnabled
    },

    toggleBlockOpenCardsEnabled: () => {
      self.blockOpenCardsEnabled = !self.blockOpenCardsEnabled
    },

    toggleBlockDealersEnabled: () => {
      self.blockDealersEnabled = !self.blockDealersEnabled
    },

    toggleBlockDealCardsEnabled: () => {
      self.blockDealCardsEnabled = !self.blockDealCardsEnabled
    },

    toggleBlockUserChipsEnabled: () => {
      self.blockUserChipsEnabled = !self.blockUserChipsEnabled
    },

    toggleBlockPlayersEnabled: () => {
      self.blockPlayersEnabled = !self.blockPlayersEnabled
    },

    toggleBlockTimingsEnabled: () => {
      self.blockTimingsEnabled = !self.blockTimingsEnabled
    },

    toggleBlockWinnersEnabled: () => {
      self.blockWinnersEnabled = !self.blockWinnersEnabled
    },

    toggleBlockChatsBubbleEnabled: () => {
      self.blockChatsBubbleEnabled = !self.blockChatsBubbleEnabled
    },

    toggleBlockEmojisEnabled: () => {
      self.blockEmojisEnabled = !self.blockEmojisEnabled
    },

    toggleBlockStatusesEnabled: () => {
      self.blockStatusesEnabled = !self.blockStatusesEnabled
    },

    toggleEnableTutorial: () => {
      self.tutorialEnableConfig = { enableTutorial: !self.tutorialEnableConfig.enableTutorial }
    },

    toggleNpsEnable: () => {
      self.npsConfig = { ...self.npsConfig, npsEnabled: !self.npsConfig.npsEnabled }
    },

    toggleNpsVideoState: () => {
      self.npsConfig = { ...self.npsConfig, enableUseNpsRemoteVideo: !self.npsConfig.enableUseNpsRemoteVideo }
    },

  }))
