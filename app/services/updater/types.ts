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

export interface UpdateInfo extends Version {
  type: UpdateTypes,
}

export interface Options {
  url: string
  history: string
  version: string
  provider: string
  apk: string
  ipa: string
  enabled: {
    apk: boolean
    ipa: boolean
    app: boolean
  }
}
