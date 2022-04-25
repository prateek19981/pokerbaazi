import { AndroidUtils, Device, Storage, IOSUtils } from '@utils'
import { config } from '@config'
import { Sentry } from '../sentry'
import { Api } from '../account-api/network/api'

export const checkRemoteAssetsUpdate = async () => {
  try {
    const response = await Api.getRemoteAssetsConfig()
    const assetsUpdatedTimestamp = response.msg?.assetsUpdatedTimestamp
    const assetsLastUpdatedTimestamp = await Storage.loadString(config.APP_REMOTE_ASSETS_CONFIG.assetsTimestampStorageKey, Device.isRelease)
    if (String(assetsUpdatedTimestamp) !== String(assetsLastUpdatedTimestamp)) {
      if (Device.isAndroid) {
        await AndroidUtils.clearCache()
        Storage.saveString(config.APP_REMOTE_ASSETS_CONFIG.assetsTimestampStorageKey, String(assetsUpdatedTimestamp), Device.isRelease).then()
      } else {
        await IOSUtils.clearCache()
        Storage.saveString(config.APP_REMOTE_ASSETS_CONFIG.assetsTimestampStorageKey, String(assetsUpdatedTimestamp), Device.isRelease).then()
      }
    }

  } catch (err) {
    Sentry.log(`Remote Assets Updater Error: ${JSON.stringify({ err })}`)
  }
}
