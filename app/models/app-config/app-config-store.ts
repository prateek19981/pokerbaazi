import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'

export const AppConfigData = {
  banners: {},
  tinyCarousel: {},
  tournamentTabs: {}
}

export const AppConfigModel = types
  .model('AppConfig', {
    banners: types.maybe(types.frozen()),
    tinyCarousel: types.maybe(types.frozen()),
    tournamentTabs: types.maybe(types.frozen())
  })
  .actions((self) => {
    const fetchAppConfig = flow(function* () {
      const instance = axios.create({
        baseURL: config.APP_REMOTE_CONFIG.baseUrl,
        timeout: config.APP_REMOTE_CONFIG.timeout,
      })
      try {
        const response = yield instance.get(config.APP_REMOTE_CONFIG.configFileName)
        // console.log(response.data)
        self.banners = response.data.banners
        self.tinyCarousel = response.data.tinyCarousel
        self.tournamentTabs = response.data.tournamentTabs
      } catch (err) {
        // console.log(err)
      }
    })
    return { fetchAppConfig }
  })
