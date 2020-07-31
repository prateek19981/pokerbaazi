import { NativeModules, Linking } from 'react-native'
import satisfies from 'semver/functions/satisfies'

import { UpdateInfo } from './types'

const RNUpdateAPK = NativeModules.RNUpdateAPK

interface AppStoreVersion {
    version: string
    force: boolean
    promo: string[]
    open: string
  }

export class UpdaterIpa {
  public info: UpdateInfo
  private remotePackage: {
      url: string
  }

  constructor() {
    this.info = {
      force: true,
      type: 'app-store',
      version: undefined,
      promo: [],
    }

    this.remotePackage = {
      url: undefined
    }
  }

  checkForUpdate = async (url) => {
    if (!url) {
      console.log("AppStore::checkForUpdateAppStore - url doesn't exist.")
      return null
    }

    const response = await fetch(url)

    const remote: AppStoreVersion = await response.json()
    try{
      console.tron.log('remote 1 ', NativeModules)

    const nativeVersion = RNUpdateAPK.versionName

    } catch(e){
      console.tron.log('error', e.message)
    }

    if (
      !remote || !satisfies(RNUpdateAPK.versionName, remote.version)
    ) {
      return null
    }
    console.tron.log('remote 2 ', remote)

    this.info = Object.assign(this.info, {
      force: remote.force,
      version: remote.version,
      promo: remote.promo,
    })

    this.remotePackage.url = remote.open

    return this.info
  }

  install = async () => {
    await Linking.openURL(this.remotePackage.url)
  }
}
