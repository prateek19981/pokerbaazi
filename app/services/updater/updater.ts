import { Platform } from 'react-native'
// import get from 'lodash/get'
import { Storage } from '@utils'

import { UpdaterApk } from './update-apk'
import { UpdaterIpa } from './update-ipa'
import { UpdaterCodePush } from './update-code-push'
import { isSkippedVersion, isTrueString } from './utils'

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

const getPropertyByPath = (object, path = [], byDefault) => {
  let index = 0
  const length = path.length
  while (object != null && index < length) {
    object = object[path[index++]]
  }
  return (index && index === length) ? object : byDefault || undefined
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
    const updaters: string[] = []

    if (Platform.OS === 'ios') {
      updaters.push('ipa')
    }

    if (Platform.OS === 'android') {
      updaters.push('apk')
    }

    updaters.push('app')

    return updaters
  }

  public async checkForUpdate() {
    const updatersKeys = this.getKeysUpdaters()

    this.skippedVersions = (await Storage.load(ROOT_STORAGE_KEY, false)) || {}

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
    const info = getPropertyByPath(this.updater, ['info'], null)

    return info
      ? Object.assign({}, info)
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
    return this.updater && this.updater.info && this.updater.info.version
  }

  public get type() {
    return this.updater && this.updater.info && this.updater.info.type
  }

  public get force() {
    return this.updater && this.updater.info && this.updater.info.force
  }

  public async skip() {
    if (!this.force) {
      try {
        if (!this.skippedVersions[this.type]) {
          this.skippedVersions[this.type] = []
        }
        this.skippedVersions[this.type].push(this.version)
        await Storage.save(ROOT_STORAGE_KEY, this.skippedVersions, false)
      } catch (err) {
        console.error('Updater skip: ', err)
      }
    }
  }
}
