import { types, flow } from 'mobx-state-tree'

import { DATE_FORMAT, Device, getFormattedDate, getMillis } from '@utils'
import { config } from '@config'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

export const AppBannersModel = types
  .model('AppBanners', {
    lastUpdatedBannerTimestamp: types.maybe(types.number),
    lastShownBannerTimestamp: types.maybe(types.number),
    timesBannerShown: types.maybe(types.number),
  })
  .extend(withRootStore)
  .volatile(() => ({
    homeScreenBanner: null,
    isVisible: false,
    isMinimised: false,
  }))
  .actions(self => ({
    setVisible: visible => {
      self.isVisible = visible
    },
    toggleMinimise: () => {
      self.isMinimised = !self.isMinimised
    },
    showBanner: (resetCount = false, isMinimised = false) => {
      self.lastShownBannerTimestamp = Date.now()
      self.timesBannerShown = resetCount ? 1 : self.timesBannerShown + 1
      self.isVisible = true
      self.isMinimised = isMinimised
    },
  }))
  .actions(self => ({
    fetchAppBanners: flow(function*() {
      const payload = [
        { key: 'app_type', value: [Device.appType, Device.defaultAppType] },
        { key: 'banner_category', value: 4 }
      ]
      try {
        const response = yield Api.getAppBanner(payload)
        const homeScreenBanner = response?.msg?.homescreenBanner
        if (homeScreenBanner?.lastUpdatedTimestamp) {
          self.homeScreenBanner = homeScreenBanner

          if (self.rootStore.AppStaticConfigStore.playStoreHideDetails) return

          const lastUpdatedTimestamp = getMillis(homeScreenBanner.lastUpdatedTimestamp, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
          const bannerMaxTimesAllowed = config.APP_REMOTE_BANNERS.maxTimesBannerShouldShow

          if (self.lastUpdatedBannerTimestamp !== lastUpdatedTimestamp) {
            self.lastUpdatedBannerTimestamp = lastUpdatedTimestamp
            self.showBanner(true, true)
          } else if (getFormattedDate(Date.now()) !== getFormattedDate(self.lastShownBannerTimestamp)) {
            self.showBanner(true, true)
          } else if (self.timesBannerShown < bannerMaxTimesAllowed) {
            self.showBanner(false, true)
          }
        }
      } catch (err) {
        // Sentry.log(`Fetch app banners: ${err}`)
      }
    })
  }))
