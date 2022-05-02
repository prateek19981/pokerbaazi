import { camelCase } from 'lodash'
import { types, flow } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { config } from '@config'

import { chatPhrases, voiceMaxDuration } from './static-chat-config'
import { bannedState, suggestedAddCashAmounts } from './static-cashier-config'
import { registerScreenConfig } from './static-auth-config'
import { socialMedia } from './social-media-config'
import { mainBannersDefault } from './static-banners-config'
import { homeConfigDefault } from './static-home-config'
import { apiErrorMessages } from './static-api-error-config'
import { specialThemeAnthemConfig } from './special-theme-anthem-config'
import { satelliteDescriptionConfig } from './static-satellite-tourney-config'
import { kycConfig } from './static-kyc-config'
import { loaderConfig } from './static-loader-config'
import { moreConfig } from './static-more-config'
import { leaderboardConfig } from './static-leaderboard-config'
import { ftdHomeTileConfig } from './ftd-home-tile'
import { practiceGamesConfig } from './static-practice-games-config'
import { rewardsConfig } from './static-rewards-config'

export const AppStaticConfigData = {
  chatPhrases,
  voiceMaxDuration,
  bannedState,
  suggestedAddCashAmounts,
  registerScreenConfig,
  mainBannersDefault,
  apiErrorMessages,
  socialMedia,
  specialThemeAnthemConfig,
  satelliteDescriptionConfig,
  kycConfig,
  homeConfigDefault,
  loaderConfig,
  moreConfig,
  leaderboardConfig,
  ftdHomeTileConfig,
  practiceGamesConfig,
  rewardsConfig
}

const SocialMedia = types.model('SocialMedia', {
  key: types.string,
  title: types.string,
  imageUrl: types.string,
  redirectionUrl: types.string
})

export enum AppTheme {
  DEFAULT = 'default',
  LIGHT = 'light',
  DARK = 'dark',
}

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
    appTheme: types.optional(types.enumeration<AppTheme>(Object.values(AppTheme)), AppTheme.LIGHT),
    apiErrorMessages: types.frozen<any>(AppStaticConfigData.apiErrorMessages),
    socialMedia: types.optional(types.array(SocialMedia), AppStaticConfigData.socialMedia),
    specialThemeAnthemConfig: types.frozen<any>(AppStaticConfigData.specialThemeAnthemConfig),
    satelliteDescriptionConfig: types.frozen<any>(AppStaticConfigData.satelliteDescriptionConfig),
    kycConfig: types.frozen<any>(AppStaticConfigData.kycConfig),
    homeConfig: types.frozen<any>(AppStaticConfigData.homeConfigDefault),
    loaderConfig: types.frozen<any>(AppStaticConfigData.loaderConfig),
    moreConfig: types.frozen<any>(AppStaticConfigData.moreConfig),
    leaderboardConfig: types.frozen<any>(AppStaticConfigData.leaderboardConfig),
    ftdHomeTileConfig: types.frozen<any>(AppStaticConfigData.ftdHomeTileConfig),
    practiceGamesConfig: types.frozen<any>(AppStaticConfigData.practiceGamesConfig)
  })
  .actions((self) => ({
    toggleRewards: () => {
      self.rewardsConfig = {
        rewardsEnabled: !self.rewardsConfig.rewardsEnabled
      }
    }
  }))
  .actions((self) => ({
    toggleDarkTheme: () => {
      self.darkThemeEnabled = !self.darkThemeEnabled
    },
    setAppTheme: (theme: AppTheme) => {
      self.appTheme = theme
    }
  }))
  .actions((self) => ({
    fetchAppStaticConfig: flow(function* () {
      try {
        const response = yield Api.getAppStaticConfig()
        const data = response?.msg
        if (data) {
          const { chatConfig, cashierConfig, mainBannersConfig, socialLinkConfig, homeConfig } = data
          self.chatPhrases = chatConfig?.chatPhrases
          self.voiceMaxDuration = chatConfig?.voiceMaxDuration
          self.bannedState = cashierConfig?.bannedStates
          self.suggestedAddCashAmounts = cashierConfig?.suggestedAddCashAmounts
          self.mainBanners = mainBannersConfig
          self.socialMedia = socialLinkConfig
          self.apiErrorMessages = AppStaticConfigData.apiErrorMessages

          if (data.registerScreenConfig) self.registerScreenConfig = data.registerScreenConfig

          if (data.kycConfig) self.kycConfig = data.kycConfig

          if (data.satelliteDescriptionConfig) self.satelliteDescriptionConfig = data.satelliteDescriptionConfig

          if (data.leaderboardConfig) self.leaderboardConfig = data.leaderboardConfig

          if (data.ftdHomeTileConfig) self.ftdHomeTileConfig = data.ftdHomeTileConfig

          if (data.specialThemeAnthemConfig) self.specialThemeAnthemConfig = data.specialThemeAnthemConfig

          if (data.loaderConfig) self.loaderConfig = data.loaderConfig

          if (data.rewardsConfig) self.rewardsConfig = data.rewardsConfig

          if (data.practiceGamesConfig) self.practiceGamesConfig = data.practiceGamesConfig

          if (homeConfig) {
            const sections = [...homeConfig.sections]
            if (AppStaticConfigData.leaderboardConfig.showBannerOnHome) {
              sections.push({ order: AppStaticConfigData.leaderboardConfig.homeBannerOrder, key: AppStaticConfigData.leaderboardConfig.key })
            }
            if (AppStaticConfigData.ftdHomeTileConfig.showBannerOnHome) {
              sections.push({ order: AppStaticConfigData.ftdHomeTileConfig.homeBannerOrder, key: AppStaticConfigData.ftdHomeTileConfig.key })
            }
            sections.sort((a, b) => a.order - b.order)
            self.homeConfig = { ...homeConfig, sections }
          }
        }
      } catch (err) {
        Sentry.log(`Fetch static app config: ${err}`)
      }
    }),

    getErrorText: function(error, defaultErrorMessage = '') {
      const errorMessage = (error?.message?.split('.') || [])[0] || defaultErrorMessage
      const errorCode = error?.code + ''
      const message = camelCase(errorMessage)
      const isCodeExistInJson = !!self.apiErrorMessages[errorCode]
      const errorJson = isCodeExistInJson ? self.apiErrorMessages[errorCode] : self.apiErrorMessages['defaultErrorMessages']
      return (
        isCodeExistInJson
          ? (errorJson?.[message] || errorJson?.['fallbackMessage'] || '')
          : (errorJson?.[defaultErrorMessage] || errorJson?.['fallbackMessage'] || '')
      ).replace("__SUPPORT_MAIL__", config.SUPPORT_CONFIG.EMAIL_ID)
    },

    getMoreOptions: function() {
      self.moreConfig = moreConfig
      return self.moreConfig
    },
  }))
