export enum CONNECT_STATUS {
  NONE = -1,
  DISCONNECT = 0,
  RECONNECTING = 1,
  CANNOT_CONNECT = 2,
  CONNECTED = 3,
  ERROR = 4,
}

export const CONNECTION_ERROR = {
  IO_SERVER_DISCONNECT: 'io server disconnect',
  INVALID_NAMESPACE: 'Invalid namespace'
}

export const ENV = {
  PROD: 'prod',
  QA: 'qa',
}
