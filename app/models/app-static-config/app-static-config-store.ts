import { camelCase } from 'lodash'
import { types, flow } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { config } from '@config'

import { chatPhrases, voiceMaxDuration } from './static-chat-config'
import { bannedState, suggestedAddCashAmounts } from './static-cashier-config'
import { registerScreen } from './static-auth-config'
import { socialMedia } from './social-media-config'
import { mainBannersDefault } from './static-banners-config'
import { homeConfigDefault } from './static-home-config'
import { apiErrorMessages } from './static-api-error-config'
import { specialThemeAnthemConfig } from './special-theme-anthem-config'
import { satelliteDescriptionDialog } from './static-satellite-tourney-config'
import { kycConfig } from './static-kyc-config'
import { loaderConfig } from './static-loader-config'
import { moreConfig } from './static-more-config'
import { leaderboardConfig } from './static-leaderboard-config'
import { ftdHomeTileConfig } from './ftd-home-tile'
import { zoomGameConfig } from './static-zoom-game-config'
import { rewardsConfig } from './static-rewards-config'
import { biometricsConfig } from './static-biometrics-config'
import { Device } from '@utils'
import { withRootStore } from '../../models/extensions/with-root-store'

export const AppStaticConfigData = {
  chatPhrases,
  voiceMaxDuration,
  bannedState,
  suggestedAddCashAmounts,
  registerScreen,
  mainBannersDefault,
  apiErrorMessages,
  socialMedia,
  specialThemeAnthemConfig,
  satelliteDescriptionDialog,
  kycConfig,
  homeConfigDefault,
  loaderConfig,
  moreConfig,
  leaderboardConfig,
  ftdHomeTileConfig,
  zoomGameConfig,
  rewardsConfig,
  biometricsConfig,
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

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    chatPhrases: types.frozen<string[]>(AppStaticConfigData.chatPhrases),
    voiceMaxDuration: types.frozen<number>(AppStaticConfigData.voiceMaxDuration),
    bannedState: types.frozen<string[]>(AppStaticConfigData.bannedState),
    suggestedAddCashAmounts: types.frozen<number[]>(AppStaticConfigData.suggestedAddCashAmounts),
    mainBanners: types.frozen(AppStaticConfigData.mainBannersDefault),
    registerScreen: types.frozen<any>(AppStaticConfigData.registerScreen),
    rewardsConfig: types.frozen<any>(AppStaticConfigData.rewardsConfig),
    darkThemeEnabled: types.optional(types.boolean, false),
    appTheme: types.optional(types.enumeration<AppTheme>(Object.values(AppTheme)), AppTheme.LIGHT),
    apiErrorMessages: types.frozen<any>(AppStaticConfigData.apiErrorMessages),
    socialMedia: types.optional(types.array(SocialMedia), AppStaticConfigData.socialMedia),
    specialThemeAnthemConfig: types.frozen<any>(AppStaticConfigData.specialThemeAnthemConfig),
    satelliteDescriptionDialog: types.frozen<any>(AppStaticConfigData.satelliteDescriptionDialog),
    kycConfig: types.frozen<any>(AppStaticConfigData.kycConfig),
    homeConfig: types.frozen<any>(AppStaticConfigData.homeConfigDefault),
    loaderConfig: types.frozen<any>(AppStaticConfigData.loaderConfig),
    moreConfig: types.frozen<any>(AppStaticConfigData.moreConfig),
    leaderboardConfig: types.frozen<any>(AppStaticConfigData.leaderboardConfig),
    ftdHomeTileConfig: types.frozen<any>(AppStaticConfigData.ftdHomeTileConfig),
    zoomGameConfig: types.frozen<any>(AppStaticConfigData.zoomGameConfig),
    biometricsConfig: types.frozen<any>(AppStaticConfigData.biometricsConfig),
  })
  .extend(withRootStore)
  .actions((self) => ({
    toggleRewards: () => {
      self.rewardsConfig = { enabled: !self.rewardsConfig.enabled }
    },
    toggleZoomGame: () => {
      self.zoomGameConfig = { enabled: !self.zoomGameConfig.enabled }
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
  }))
  .actions((self) => ({
    toggleDarkTheme: () => {
      self.darkThemeEnabled = !self.darkThemeEnabled
    },
    setAppTheme: (theme: AppTheme) => {
      self.appTheme = theme
    },
  }))
  .actions((self) => ({
    fetchAppStaticConfig: flow(function* () {
      try {
        const response = yield Api.getAppStaticConfig()
        const data = response?.msg
        if (data) {
          const { chatConfig, cashierConfig, socialLinkConfig, homeConfig } = data

          self.chatPhrases = chatConfig?.chatPhrases
          self.voiceMaxDuration = chatConfig?.voiceMaxDuration
          self.bannedState = cashierConfig?.bannedStates
          self.suggestedAddCashAmounts = cashierConfig?.suggestedAddCashAmounts
          self.socialMedia = socialLinkConfig
          self.apiErrorMessages = AppStaticConfigData.apiErrorMessages

          self.kycConfig = data.kycConfig || self.kycConfig
          self.registerScreen = data.registerScreenConfig || self.registerScreen
          self.mainBanners = data.mainBannersConfig || self.mainBanners
          self.satelliteDescriptionDialog = data.satelliteDescriptionConfig || self.satelliteDescriptionDialog
          self.leaderboardConfig = data.leaderboardConfig || self.leaderboardConfig
          self.ftdHomeTileConfig = data.ftdHomeTileConfig || self.ftdHomeTileConfig
          self.specialThemeAnthemConfig = data.specialThemeAnthemConfig || self.specialThemeAnthemConfig
          self.rewardsConfig = data.rewardsConfig || self.rewardsConfig
          self.zoomGameConfig = data.zoomGameConfig || { enabled: false } || self.zoomGameConfig
          if (Device.isProd && data.biometricsConfig) {
            self.biometricsConfig = data.biometricsConfig
          }

          if (homeConfig) {
            const sections = [...homeConfig.sections]
            if (AppStaticConfigData.leaderboardConfig.showBannerOnHome) {
              sections.push({
                order: AppStaticConfigData.leaderboardConfig.homeBannerOrder,
                key: AppStaticConfigData.leaderboardConfig.key,
              })
            }
            if (AppStaticConfigData.ftdHomeTileConfig.showBannerOnHome) {
              sections.push({
                order: AppStaticConfigData.ftdHomeTileConfig.homeBannerOrder,
                key: AppStaticConfigData.ftdHomeTileConfig.key,
              })
            }
            sections.sort((a, b) => a.order - b.order)
            self.homeConfig = { ...homeConfig, sections }
          }
          self.loaderConfig = data.loaderConfig || loaderConfig
        }
      } catch (err) {
        Sentry.log(`Fetch static app config: ${err}`)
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
      self.moreConfig = moreConfig
      return self.moreConfig
    },
  }))
