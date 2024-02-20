export const GRAPH_REQUEST_PARAMS = {
  height: 212,
  width: 212,
  type: 'small',
}

export const FETCH_PROFILE_IMAGE = `/me?fields=picture.height(${GRAPH_REQUEST_PARAMS.height}).width(${GRAPH_REQUEST_PARAMS.width})&type=${GRAPH_REQUEST_PARAMS.type}`

/**
 *  possible android values: 'web_only' 'native_with_fallback' 'native_only'
 *  possible ios values: 'browser'
 *  using 'native_with_fallback' showing wrong user behavior on android app.
 */
export const LOGIN_BEHAVIOUR = {
  android: 'web_only',
  ios: 'browser',
}

export enum ACTIVE_AVATAR {
  INTERNAL= 'internal',
  EXTERNAL= 'external'
}
