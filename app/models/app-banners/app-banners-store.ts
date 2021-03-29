import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { DATE_FORMAT, Device, getMillis, Storage } from '@utils'

export const AppBannersData = {
  homescreenBanner: {}
}

export const AppBannersModel = types
  .model('AppBanners', {
    homescreenBanner: types.maybe(types.frozen())
  })
  .actions((self) => {
    const fetchAppBanners = flow(function* () {
      const instance = axios.create({
        baseURL: config.APP_REMOTE_BANNERS.baseUrl,
        timeout: config.APP_REMOTE_BANNERS.timeout,
      })
      try {
        const response = yield instance.get(config.APP_REMOTE_BANNERS.bannersFileName)

        if (response?.data?.homescreenBanner && response?.data?.homescreenBanner?.lastUpdatedTimestamp) {
          const lastUpdatedBannerTimestampStorage = Number(yield Storage.loadString(config.APP_REMOTE_BANNERS.lastUpdatedBannerTimestampKey, Device.isRelease))
          const lastShownBannerTimestampStorage = Number(yield Storage.loadString(config.APP_REMOTE_BANNERS.lastShownBannerTimestampKey, Device.isRelease))
          const lastUpdatedBannerTimestampResponse = Number(getMillis(response?.data?.homescreenBanner?.lastUpdatedTimestamp, DATE_FORMAT['YYYY-MM-DD HH:mm:ss']))

          const maxTimesBannerShouldShow = config.APP_REMOTE_BANNERS.maxTimesBannerShouldShow
          const timesBannerShown = Number(yield Storage.loadString(config.APP_REMOTE_BANNERS.timesBannerShownKey, Device.isRelease))

          if (lastUpdatedBannerTimestampStorage !== lastUpdatedBannerTimestampResponse) {
            self.homescreenBanner = { ...response.data.homescreenBanner, showBanner: true }
            yield Storage.saveString(config.APP_REMOTE_BANNERS.lastUpdatedBannerTimestampKey, lastUpdatedBannerTimestampResponse.toString(), Device.isRelease)
            yield Storage.saveString(config.APP_REMOTE_BANNERS.lastShownBannerTimestampKey, Date.now().toString(), Device.isRelease)
            yield Storage.saveString(config.APP_REMOTE_BANNERS.timesBannerShownKey, "1", Device.isRelease)
          } else {
            const lastShownBannerTimestampStorageDay = new Date(lastShownBannerTimestampStorage).getDate()
            const today = new Date().getDate()
            if (today !== lastShownBannerTimestampStorageDay) {
              self.homescreenBanner = { ...response.data.homescreenBanner, showBanner: true }
              yield Storage.saveString(config.APP_REMOTE_BANNERS.lastUpdatedBannerTimestampKey, lastUpdatedBannerTimestampResponse.toString(), Device.isRelease)
              yield Storage.saveString(config.APP_REMOTE_BANNERS.lastShownBannerTimestampKey, Date.now().toString(), Device.isRelease)
              yield Storage.saveString(config.APP_REMOTE_BANNERS.timesBannerShownKey, "1", Device.isRelease)
            } else {
              if (timesBannerShown < maxTimesBannerShouldShow) {
                self.homescreenBanner = { ...response.data.homescreenBanner, showBanner: true }
                yield Storage.saveString(config.APP_REMOTE_BANNERS.lastUpdatedBannerTimestampKey, lastUpdatedBannerTimestampResponse.toString(), Device.isRelease)
                yield Storage.saveString(config.APP_REMOTE_BANNERS.lastShownBannerTimestampKey, Date.now().toString(), Device.isRelease)
                yield Storage.saveString(config.APP_REMOTE_BANNERS.timesBannerShownKey, (timesBannerShown + 1).toString(), Device.isRelease)
              } else {
                self.homescreenBanner = { showBanner: false }
              }
            }
          }
        }
      } catch (err) {
        console.log(err)
      }
    })
    return { fetchAppBanners }
  })
