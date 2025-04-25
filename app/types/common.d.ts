type AnyType = boolean | string | number | object

type AnyTypeOptional = boolean | string | number | object | undefined | null

type ObjectType = {
  [key: string]: boolean | boolean[] | string | string[] | number | number[] | ObjectType | ObjectType[]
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

type FunctionType = (...args) => void | Promise<void>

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
  device_fingerprint?: string
  app_type: number
  screen_size?: string
  operating_system?: string
  device_type?: string
  device_model?: string
  device_unique_id?: string
  pack_version?: string
  for_app?: number
  device_ad_identifier?: string
  build_version: string
  device_token?: string
  user_id_game?: string
  ip_address?: string
}

type SignUpParamsType = CommonDeviceParamsInterface & {
  reg_type_id?: number
  sign_up_code?: string
}

type RequestTrace = {
  getAttribute: (attribute: string) => string | null
  getAttributes: () => { [key: string]: string }
  setHttpResponseCode: (code: number | null) => void
  putAttribute: (attribute: string, value: string) => void
  removeAttribute: (attribute: string) => void
  setHttpResponseCode: (code: number | null) => void
  setRequestPayloadSize: (bytes: number | null) => void
  setResponsePayloadSize: (bytes: number | null) => void
  setResponseContentType: (contentType: string | null) => void
  start: () => Promise<null>
  stop: () => Promise<null>
}

type APIMetaData = {
  requestTrace: RequestTrace | null
}

type APIRequest = Request & {
  baseURL: string
  metadata: APIMetaData
}

type APIResponseAttributes = {
  status: number
  errorCode: number | null
  extraParams: string
}

type APIResponse = Response & {
  data: {
    errCode: number | string
    errMessage: string
  }
  config: {
    baseURL: string
    metadata: APIMetaData
  }
}
