import { SemVer } from 'semver'

export type UpdateTypes = 'app-store' | 'server-apk' | 'code-push'

export interface Version {
  raw: string;
  major: number;
  minor: number;
  patch: number;
  version: string;
  build: Array<string>;
  force: boolean
}

export interface Options {
  url: string
  storeUrl: string
  history: string
  version: string
  provider: string
  enabled: {
    apk: boolean
    ipa: boolean
    app: boolean
  }
}

export interface UpdateInfo {
  ipa_url: string
  apk_url: string
}

export interface UpdaterInfo extends SemVer {
  type: UpdateTypes,
  force: boolean,
}
