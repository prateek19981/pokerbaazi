import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { DATE_FORMAT, Device, getFormattedDate, getMillis, Storage } from '@utils'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'

export const AppBannersModel = types
  .model('AppBanners', {
    lastUpdatedBannerTimestamp: types.maybe(types.number),
    lastShownBannerTimestamp: types.maybe(types.number),
    timesBannerShown: types.maybe(types.number),
  })
  .volatile(self => ({
    homescreenBanner: null,
    isVisible: false,
  }))
  .actions(self => ({
    setVisible: visible => {
      self.isVisible = visible
    },
    showBanner: (resetCount = false) => {
      self.lastShownBannerTimestamp = Date.now()
      self.timesBannerShown = resetCount ? 1 : self.timesBannerShown + 1
      self.isVisible = true
    },
  }))
  .actions(self => ({
    fetchAppBanners: flow(function*(appType, bannerCategory) {
      const payload = [
        { key: 'app_type', value: appType },
        { key: 'banner_category', value: bannerCategory }
      ]
      try {
        const response = yield Api.getAppBanner(payload)
        if (response?.msg?.homescreenBanner && response.msg.homescreenBanner.lastUpdatedTimestamp) {
          const lastUpdatedTimestamp = getMillis(response?.msg?.homescreenBanner?.lastUpdatedTimestamp, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)

          const bannerMaxTimesAllowed = config.APP_REMOTE_BANNERS.maxTimesBannerShouldShow

          self.homescreenBanner = response.msg.homescreenBanner

          if (self.lastUpdatedBannerTimestamp !== lastUpdatedTimestamp) {
            self.lastUpdatedBannerTimestamp = lastUpdatedTimestamp
            self.showBanner(true)
          } else if (getFormattedDate(Date.now()) !== getFormattedDate(self.lastShownBannerTimestamp)) {
            self.showBanner(true)
          } else if (self.timesBannerShown < bannerMaxTimesAllowed) {
            self.showBanner()
          }
        }
      } catch (err) {
        Sentry.log(`Fetch app banners: ${JSON.stringify({ err })}`)
        console.log(err)
      }
    })
  }))
