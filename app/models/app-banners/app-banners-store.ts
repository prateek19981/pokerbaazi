import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { Device, Storage } from '@utils'

// Example Response
// {
//   "homescreenBanner": {
//     "name": "Blockbuster",
//     "buttonText": "Details",
//     "imageUri": "https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-1.jpg?V=1",
//     "redirectionType": "WEBLINK",
//     "redirectionParams": {
//       "browserHeaderName": "Blockbuster",
//       "redirectionUrl": "https://www.pokerbaazi.com/promotions/blockbuster",
//       "browserRedirection": "internal"
//     },
//     "lastUpdatedTimestamp": "2021-03-26 13:00:00"
//   }
// }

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
          const lastUpdatedBannerTimestamp = yield Storage.loadString(config.APP_REMOTE_BANNERS.lastUpdatedBannerTimestampKey, Device.isRelease)

          if (lastUpdatedBannerTimestamp) {
            const lastUpdatedBannerDate = new Date(lastUpdatedBannerTimestamp).getDate()
            const today = new Date().getDate()
            if (lastUpdatedBannerDate !== today) {
              self.homescreenBanner = { ...response.data.homescreenBanner, showBanner: true }
              // yield Storage.saveString(config.APP_REMOTE_BANNERS.lastShownBannerTimestampKey, null, Device.isRelease)
              yield Storage.saveString(config.APP_REMOTE_BANNERS.lastUpdatedBannerTimestampKey, response.data.homescreenBanner.lastUpdatedTimestamp, Device.isRelease)
            } else {
              self.homescreenBanner = { showBanner: false }
            }
          } else {
            self.homescreenBanner = { ...response.data.homescreenBanner, showBanner: true }
            // yield Storage.saveString(config.APP_REMOTE_BANNERS.lastShownBannerTimestampKey, null, Device.isRelease)
            yield Storage.saveString(config.APP_REMOTE_BANNERS.lastUpdatedBannerTimestampKey, response.data.homescreenBanner.lastUpdatedTimestamp, Device.isRelease)
          }
        }
      } catch (err) {
        console.log(err)
      }
    })
    return { fetchAppBanners }
  })
