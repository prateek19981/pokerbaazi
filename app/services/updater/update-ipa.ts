import { Linking, NativeModules } from 'react-native'
import satisfies from 'semver/functions/satisfies'

import { UpdateInfo } from './types'
import { isTrueString } from './utils'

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
      console.error('AppStore::checkForUpdateAppStore - url doesnt exist.')
      return null
    }

    const response = await fetch(url)
    const remotePackage: AppStoreVersion = await response.json()

    if (
      !remotePackage || !satisfies(RNUpdateAPK.versionName, remotePackage.version)
    ) {
      return null
    }

    this.info = Object.assign(this.info, {
      force: isTrueString(remotePackage.force),
      version: remotePackage.version,
      promo: remotePackage.promo,
    })

    this.remotePackage.url = remotePackage.open

    return this.info
  }

  install = async () => {
    await Linking.openURL(this.remotePackage.url)

    // const canOpenURL = await Linking.canOpenURL(this.remotePackage.url)

    // if (canOpenURL) {
    //   Linking.openURL(this.remotePackage.url)
    // } else {
    //   throw new Error(canOpenURL)
    // }
  }
}
