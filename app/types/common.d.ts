type AnyType = boolean | string | number | object

type AnyTypeOptional = boolean | string | number | object | undefined | null

type ObjectType = {
  [key: string]: boolean | string | number | ObjectType
}

type ObjectTypeNumber = {
  [key: string]: number
}

type ObjectTypeString = {
  [key: string]: string
}

type ObjectTypeBoolean = {
  [key: string]: boolean
}

type FunctionType = (...args) => void

type FunctionTypeNumber = (...args) => number

type FunctionTypeString = (...args) => string

type FunctionTypeObject = (...args) => ObjectType

type ObjectTypeWithFunction = {
  [key: string]: boolean | string | number | ObjectType | FunctionType
}

type CustomImageSourceType = {
  uri: string
  isLocal?: boolean
}

type Timeout = ReturnType<typeof setTimeout> | null | undefined;

type CommonDeviceParamsInterface = {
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
