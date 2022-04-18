import { AndroidUtils, Device, Storage } from '@utils'
import { config } from '@config'

import { Sentry } from '../sentry'
import { Api } from '../account-api/network/api'
import { IOSUtils } from '../../utils/ios-utils.ios'

export const checkRemoteAssetsUpdate = async () => {
  console.log('checkRemoteAssetsUpdate')

  try {
    const response = await Api.getRemoteAssetsConfig()
    const assetsUpdatedTimestamp = response.msg?.assetsUpdatedTimestamp
    const assetsLastUpdatedTimestamp = await Storage.loadString(config.APP_REMOTE_ASSETS_CONFIG.assetsTimestampStorageKey, Device.isRelease)
    if (String(assetsUpdatedTimestamp) === String(assetsLastUpdatedTimestamp)) {
      console.log('checkRemoteAssetsUpdate NOT MATCHING clearing cache')
      if (Device.isAndroid) {
        await AndroidUtils.clearCache()
        Storage.saveString(config.APP_REMOTE_ASSETS_CONFIG.assetsTimestampStorageKey, String(assetsUpdatedTimestamp), Device.isRelease).then()
      } else {
        await IOSUtils.clearCache()
        Storage.saveString(config.APP_REMOTE_ASSETS_CONFIG.assetsTimestampStorageKey, String(assetsUpdatedTimestamp), Device.isRelease).then()
        console.log('Cannot clear cache as iOS is not supported yet')
      }
    }

  } catch (err) {
    Sentry.log(`Remote Assets Updater Error: ${JSON.stringify({ err })}`)
  }
}
