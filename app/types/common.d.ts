type ObjectType = {
  [key:string]: boolean | string | number | ObjectType | any
}

type ObjectTypeNumber = {
  [key:string]: number
}

type FunctionType = (...args) => void

type FunctionTypeNumber = (...args) => number

type FunctionTypeString = (...args) => string

type FunctionTypeObject = (...args) => ObjectType

type CustomImageSourceType = {
  uri: string,
  isLocal?: boolean
}

interface CommonDeviceParamsInterface {
  device_fingerprint: string
  app_type: number
  for_app: number
  screen_size: string
  operating_system: string
  device_type: string
  device_model: string
  device_unique_id: string
  device_ad_identifier: string
  pack_version: string
  build_version: string
  device_token: string
  user_id_game: string
}

interface DeeplinkNavigationDataType {
  redirectionType?: string
  name?: string
  buttonText?: string
  label?: string
  description?: string
  image?: string
  event?: string
  redirectionParams?: {
    gameType?: string
    subGameType?: string
    tournamentId?: string
    tournamentServerId?: string
    tournamentServerUrl?: string
    tournamentName?: string
    redirectionUrl?: string
    inviteCode?: string
    signUpCode?: string
    browserRedirection?: string
    fullBrowser?: string
    headerColor?: string
    browserHeaderName?: string
    showHeader?: '0' | '1' | boolean
    extraParams?: ObjectType
    data?: ObjectType
  }
}

interface NavigationType {
  key?: string
  index?: number
  routeNames?: any
  history?: any
  routes?: any
  type?: string
  stale?: false
  dispatch?: FunctionType
  goBack?: () => void
  navigate: (screenName: string, params?: ObjectType) => void
  push?: (screenName: string, params?: ObjectType) => void
}
