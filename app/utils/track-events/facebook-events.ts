import { RNFbsdk } from '../../services/facebook'
import { getCommonParams } from '../oauth-params'

export const trackCustomEventFB = async (eventName:string, authDetails, params?:any) => {
  const deviceParams = await getCommonParams()
  RNFbsdk.AppEventsLogger.logEvent(eventName, {
    userName: authDetails?.userName || '',
    userId: authDetails?.userId || '',
    ...deviceParams,
    ...params
  })
}
