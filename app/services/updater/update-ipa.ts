import { Linking } from 'react-native'
import { UpdateInfo, Options } from './types'
import { SemVer } from 'semver'

export class UpdaterIpa {
  public info: UpdateInfo
  public type: string
  private options: Options

  constructor(options: Options, info: UpdateInfo) {
    this.type = 'app-store'
    this.options = options
    this.info = info
  }

  async checkForUpdate (remoteVersion: SemVer) {
    return true
  }

  download = async (onProgress: (progress: number) => void, installMode?) => {}

  install = async (installMode: any = "") => {
    await Linking.openURL(this.info.ipa_url)
  }
}
