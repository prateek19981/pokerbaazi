import * as UpdateAPK from './update-apk'
import codePush from 'react-native-code-push'
import * as storage from '../../utils/storage'
import { NativeModules, Linking, Platform } from 'react-native'
import satisfies from 'semver/functions/satisfies'
import { UpdaterApk } from './update-apk'
import { UpdaterIpa } from './update-ipa'
import { UpdaterCodePush } from './update-code-push'

const ROOT_STORAGE_KEY = 'UPDATE_VERSION_SKIP'

const isTrueString = (name: boolean | string) =>
  ['true', 'yes'].indexOf(String(name).toLowerCase()) > -1

interface OptionsApk {
  enabled: boolean | string
  url: string
}

interface OptionsIpa {
  enabled: boolean | string
  url: string
}

interface OptionsApp {
  enabled: boolean | string
}

interface Options {
  apk: OptionsApk
  ipa: OptionsIpa
  app: OptionsApp
}

export class Updater {
  private readonly options: Options
  private versions: { [key: string]: string[] }
  private updaters: {
    apk: UpdaterApk,
    ipa: UpdaterIpa,
    app: UpdaterCodePush,
  }

  updater: UpdaterApk | UpdaterIpa | UpdaterCodePush

  constructor(options: Options) {
    this.options = options
    this.updaters = {
      apk: new UpdaterApk(),
      ipa: new UpdaterIpa(),
      app: new UpdaterCodePush(),
    }
    this.updater = null
  }

  getKeysUpdaters = () => {
    const updaters: [any] = ['app']

    if (Platform.OS === 'ios') {
      updaters.push('ipa')
    }

    if (Platform.OS === 'android') {
      updaters.push('apk')
    }

    return updaters
  }

  // this function return updater or null
  async checkForUpdate() {
    const updatersKeys = this.getKeysUpdaters()
    let updater = null

    const res = await Promise.all(
      updatersKeys.map(async key => {
        const updater = this.updaters[key]
        const updaterOptions = this.options[key]

        const url = key === 'app' ? undefined : updaterOptions.url;

        return isTrueString(updaterOptions.enabled)
          ? updater.checkForUpdate(url)
            .catch(() => null)
          : null
      })
    ).catch(e => console.tron.log('e', e))

    console.tron.log('UPDATES: ', res)

    updatersKeys.forEach((key, index) => {
      const info = res[index]

      if (info) {
        updater = this.updaters[key]
      }
    })

    this.updater = updater

    return updater
      ? Object.assign({}, updater.info)
      : null
  }

  download(...params) {
    if (this.updater && this.updater.info.type !== 'app-store') {
      return this.updater.download(...params)
    }
  }

  async install() {
    if (this.updater) {
      await this.updater.install()
    }
  }
}
