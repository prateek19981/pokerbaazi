import { Platform } from 'react-native'
// import get from 'lodash/get'

import { Storage } from '@utils'

import { UpdaterApk } from './update-apk'
import { UpdaterIpa } from './update-ipa'
import { UpdaterCodePush } from './update-code-push'
import { isSkippedVersion, isTrueString } from './utils'
import config from '@config'

const ROOT_STORAGE_KEY = 'UPDATE_VERSION_SKIP'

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
  public updater: UpdaterApk | UpdaterIpa | UpdaterCodePush
  private skippedVersions: { [key: string]: string[] }
  private readonly updaters: {
    apk: UpdaterApk,
    ipa: UpdaterIpa,
    app: UpdaterCodePush,
  }

  constructor(options: Options) {
    this.options = options
    this.updaters = {
      apk: new UpdaterApk(),
      ipa: new UpdaterIpa(),
      app: new UpdaterCodePush(),
    }
    this.updater = null
    this.skippedVersions = {}
  }

  private getKeysUpdaters = () => {
    const updaters: [any] = ['app']

    if (Platform.OS === 'ios') {
      updaters.push('ipa')
    }

    if (Platform.OS === 'android') {
      updaters.push('apk')
    }

    return updaters
  }

  public async checkForUpdate() {
    const updatersKeys = this.getKeysUpdaters()

    this.skippedVersions = (await Storage.load(ROOT_STORAGE_KEY)) || {}

    const res = await Promise.all(
      updatersKeys.map(key => {
        const updater = this.updaters[key]
        const updaterOptions = this.options[key]

        const url = key === 'app' ? undefined : updaterOptions.url

        return isTrueString(updaterOptions.enabled)
          ? updater.checkForUpdate(url)
            .catch((e) => {
              console.error('ERROR:', e)
              return null
            })
          : null
      })
    )

    updatersKeys.forEach((key, index) => {
      const info = res[index]

      if (info && !isSkippedVersion(this.skippedVersions, info)) {
        this.updater = this.updaters[key]
      }
    })

    return this.updater
      ? Object.assign({}, this.updater.info)
      : null
  }

  public download(...params) {
    if (this.updater && this.type !== 'app-store') {
      return (this.updater as any).download(...params)
    }
  }

  public async install() {
    if (this.updater) {
      await this.updater.install()
    }
  }

  public get version() {
    const { info: version } = this.updater
    return version
  }

  public get type() {
    const { info: type } = this.updater
    return type
  }

  public get force() {
    const { info: force } = this.updater
    return force
  }

  public async skip() {
    if (!this.force) {
      try {
        if (!this.skippedVersions[this.type]) {
          this.skippedVersions[this.type] = []
        }
        this.skippedVersions[this.type].push(this.version)
        await Storage.save(ROOT_STORAGE_KEY, this.skippedVersions)
      } catch (err) {
        console.error('Updater skip: ', err)
      }
    }
  }
}

export const update = new Updater({
  apk: {
    enabled: config.CHECK_UPDATES_APK,
    url: `${config.UPDATE_APK_URL}?time=${new Date().getTime()}`,
  },
  ipa: {
    enabled: config.CHECK_UPDATES_IPA,
    url: `${config.UPDATE_IPA_URL}?time=${new Date().getTime()}`,
  },
  app: {
    enabled: config.CHECK_UPDATES_APP,
  },
})
