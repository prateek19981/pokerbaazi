import { Facebook } from '../../services/facebook'
import { getCommonParams } from '../oauth-params'

export const trackCustomEventFB = async (eventName:string, authDetails, params?:any) => {
  const deviceParams = await getCommonParams()
  Facebook.AppEventsLogger.logEvent(eventName, {
    userName: authDetails?.userName || '',
    userId: authDetails?.userId || '',
    ...deviceParams,
    ...params
  })
}
