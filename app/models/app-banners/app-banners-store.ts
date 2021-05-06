import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { DATE_FORMAT, Device, getFormattedDate, getMillis, Storage } from '@utils'
import { Sentry } from '@services'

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
    fetchAppBanners: flow(function*() {
      const instance = axios.create({
        baseURL: config.APP_REMOTE_BANNERS.baseUrl,
        timeout: config.APP_REMOTE_BANNERS.timeout,
        headers: { 'Cache-Control': 'no-cache' },
      })
      try {
        const response = yield instance.get(config.APP_REMOTE_BANNERS.bannersFileName)
        if (response?.data?.homescreenBanner && response.data.homescreenBanner.lastUpdatedTimestamp) {
          const lastUpdatedTimestamp = getMillis(response?.data?.homescreenBanner?.lastUpdatedTimestamp, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)

          const bannerMaxTimesAllowed = config.APP_REMOTE_BANNERS.maxTimesBannerShouldShow

          self.homescreenBanner = response.data.homescreenBanner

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
