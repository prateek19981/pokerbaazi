import * as UpdateAPK from './update-apk'
import codePush from 'react-native-code-push'
import * as storage from '../../utils/storage'
import { NativeModules, Linking, Platform } from 'react-native'
import satisfies from 'semver/functions/satisfies'

const ROOT_STORAGE_KEY = 'UPDATE_VERSION_SKIP'
const RNUpdateAPK = NativeModules.RNUpdateAPK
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

interface AppStoreVersion {
  version: string
  force: boolean
  promo: string[]
  open: string
}

interface Download {
  (progress: number): void
}

interface CheckForUpdateResult {
  force: boolean
  failed?: boolean
  type: string
  version: string
  promo?: string[]
  download?: (download?: Download) => any
  install?: (update?: any) => any
}

export class Updater {
  private readonly options: Options
  private versions: { [key: string]: string[] }
  private package: any
  private updateResult: CheckForUpdateResult

  public listeners: { [key: string]: Function[] } = {
    download: [],
  }

  constructor(options: Options) {
    this.options = options
  }

  async checkForUpdateAPK(url) {
    if (Platform.OS !== 'android') {
      return null
    }
    if (!url) {
      console.log("Updater::checkForUpdateAPK - url doesn't exist.")
      return null
    }

    const remote: UpdateAPK.UpdateAPKVersion = await UpdateAPK.checkUpdate(url)

    UpdateAPK.patchSSLProvider().catch(() => console.log('Possible SSL Problem'))

    if (!remote) {
      return null
    }

    this.updateResult = {
      type: 'server-apk',
      force: remote.force,
      promo: remote.promo,
      version: remote.version,
      download: (download: Download) => {
        return UpdateAPK.download(remote, (progress) => download && download(progress))
      },
      install: (pkg) => {
        if (pkg) {
          UpdateAPK.install(pkg, remote.provider)
        }
      },
    }
  }

  async checkForUpdateAppStore(url: string) {
    if (Platform.OS !== 'ios') {
      return null
    }
    if (!url) {
      console.log("AppStore::checkForUpdateAppStore - url doesn't exist.")
      return null
    }

    const response = await fetch(url)
    const remote: AppStoreVersion = await response.json()
 
    if (
      !remote ||
      RNUpdateAPK.versionName === remote.version ||
      !satisfies(RNUpdateAPK.versionName, remote.version)
    ) {
      return null
    }

    const force = remote.force
    this.updateResult = {
      force,
      version: remote.version,
      type: 'appstore',
      promo: remote.promo,
      install: async () => {
        await Linking.openURL(remote.open)
      },
    }
  }

  async checkForUpdateCodePush() {
    const isCodePush = await codePush.checkForUpdate()

    if (!isCodePush || !isCodePush.downloadUrl) {
      return null
    }

    this.updateResult = {
      force: isCodePush.isMandatory,
      type: 'codepush',
      promo: isCodePush.description.split(';'),
      version: isCodePush.label,
      download: async (download: Download) => {
        return isCodePush.download((p) => download && download(p.receivedBytes / p.totalBytes))
      },
      install: async (pkg: any) => {
        if (pkg) {
          await pkg.install(codePush.InstallMode.IMMEDIATE)
        }
      },
    }
  }

  async checkForUpdate() {
    const { apk, app, ipa } = this.options

    this.versions = (await storage.load(ROOT_STORAGE_KEY)) || {}

    await Promise.all([
      isTrueString(app.enabled) &&
      this.checkForUpdateCodePush().catch((err) => console.log('[CodePush]', err)),
      isTrueString(apk.enabled) &&
        this.checkForUpdateAPK(apk.url).catch((err) =>
          console.log('[UpdateAPK]', err),
        ),
      isTrueString(ipa.enabled) &&
        this.checkForUpdateAppStore(ipa.url).catch((err) => console.log('[AppsStore]', err)),
    ])
    if (!this.isUpdate) {
      this.emit('not-update')
    }
  }

  public get version() {
    return this.isUpdate && this.updateResult.version
  }

  public get promo() {
    return (this.isUpdate && this.updateResult.promo) || []
  }

  public get type() {
    return this.isUpdate && this.updateResult.type
  }

  public isFailed() {
    return this.updateResult && this.updateResult.failed
  }

  public get isForce() {
    return this.isUpdate && this.updateResult.force
  }

  public get isUpdate() {
    return !!this.updateResult && !this.isSkip()
  }

  public get isDownload() {
    return this.isUpdate && !!this.updateResult.download
  }

  public get isInstall() {
    return this.isUpdate && !!this.updateResult.install
  }

  public isSkip() {
    const versions = this.storage(this.updateResult.type)
    return versions.indexOf(String(this.updateResult.version).toLowerCase()) > -1
  }

  storage(type) {
    try {
      if (!this.versions[type]) {
        return []
      }
      return this.versions[type]
    } catch (err) {
      this.emit('error', err)
      return []
    }
  }

  async storageSave(type, version) {
    try {
      if (!this.versions[type]) {
        this.versions[type] = []
      }
      this.versions[type].push(version)
      await storage.save(ROOT_STORAGE_KEY, this.versions)
    } catch (err) {
      this.emit('error', err)
    }
  }

  public async skip() {
    if (!this.isForce) {
      await this.storageSave(this.updateResult.type, this.updateResult.version)
      this.emit('skip')
    }
  }

  public async download(download?: Download) {
    if (!this.updateResult || !this.isDownload) {
      return null
    }
    this.emit('download-start')
    try {
      this.package = await this.updateResult.download((progress) => {
        this.emit('download-progress', progress)
        download && download(progress)
      })
      this.emit('download-end')
      return true
    } catch (err) {
      if (this.updateResult) {
        this.updateResult.failed = true
      }
      this.emit('error', err)
      return null
    }
  }

  public async install() {
    if (!this.updateResult) {
      return null
    }
    try {
      this.emit('install-start')
      this.isInstall && (await this.updateResult.install(this.package))
      this.emit('install-end')
      return true
    } catch (err) {
      if (this.updateResult) {
        this.updateResult.failed = true
      }
      this.emit('error', err)
      return null
    }
  }

  public on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = []
    }
    this.listeners[event].push(callback)
  }

  private emit(event: string, value?: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach((callback) => callback(value))
    }
  }
}
