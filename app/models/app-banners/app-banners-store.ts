import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { DATE_FORMAT, Device, getMillis, Storage } from '@utils'

export const AppBannersData = {
  homescreenBanner: {},
  lastUpdatedBannerTimestamp: 0,
  lastShownBannerTimestamp: 0,
  timesBannerShown: 0,
  showBanner: false,
}

export const AppBannersModel = types
  .model('AppBanners', {
    homescreenBanner: types.maybe(types.frozen()),
    lastUpdatedBannerTimestamp: types.maybe(types.number),
    lastShownBannerTimestamp: types.maybe(types.number),
    timesBannerShown: types.maybe(types.number),
    showBanner: false,
  })
  .actions(self => {
    const fetchAppBanners = flow(function*() {
      const instance = axios.create({
        baseURL: config.APP_REMOTE_BANNERS.baseUrl,
        timeout: config.APP_REMOTE_BANNERS.timeout,
      })
      try {
        const response = yield instance.get(config.APP_REMOTE_BANNERS.bannersFileName)

        if (response?.data?.homescreenBanner && response?.data?.homescreenBanner?.lastUpdatedTimestamp) {
          const lastUpdatedBannerTimestampResponse = Number(
            getMillis(response?.data?.homescreenBanner?.lastUpdatedTimestamp, DATE_FORMAT['YYYY-MM-DD HH:mm:ss']),
          )
          const maxTimesBannerShouldShow = config.APP_REMOTE_BANNERS.maxTimesBannerShouldShow
          if (self.lastUpdatedBannerTimestamp !== lastUpdatedBannerTimestampResponse) {
            self.homescreenBanner = { ...response.data.homescreenBanner }
            self.lastShownBannerTimestamp = Date.now()
            self.lastUpdatedBannerTimestamp = lastUpdatedBannerTimestampResponse
            self.timesBannerShown = 1
            self.showBanner = true
          } else {
            const lastShownBannerTimestampDay = new Date(self.lastShownBannerTimestamp).getDate()
            const today = new Date().getDate()
            if (today !== lastShownBannerTimestampDay) {
              self.homescreenBanner = { ...response.data.homescreenBanner }
              self.lastShownBannerTimestamp = Date.now()
              self.lastUpdatedBannerTimestamp = lastUpdatedBannerTimestampResponse
              self.timesBannerShown = 1
              self.showBanner = true
            } else {
              if (self.timesBannerShown < maxTimesBannerShouldShow) {
                self.homescreenBanner = { ...response.data.homescreenBanner }
                self.lastShownBannerTimestamp = Date.now()
                self.lastUpdatedBannerTimestamp = lastUpdatedBannerTimestampResponse
                self.timesBannerShown = self.timesBannerShown + 1
                self.showBanner = true
              } else {
                self.showBanner = false
              }
            }
          }
        }
      } catch (err) {
        console.log(err)
      }
    })
    const setVisible = visible => {
      self.showBanner = visible
    }
    return { fetchAppBanners, setVisible }
  })
