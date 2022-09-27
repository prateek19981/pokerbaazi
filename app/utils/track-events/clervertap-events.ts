import { NativeModules } from 'react-native'
import { CleverTap } from '../../services/clevertap'
import { getCommonParams } from '../oauth-params'
import { parseString } from '../helper'
import { TRACK_EVENTS } from './events'
import { setFireBaseUserProperty, trackCustomEventFirebase } from './firebase-events'

export const trackEventCleverTapOnBoard = async (userId: string|number, username: string, user: any, signUpCode?: string) => {
  const onBoardData: any = {
    Identity: userId,
    Name: username,
    Email: user?.email || '',
    Phone: user?.phoneNumber || '',
    medium: 'App',
    signUpCode: signUpCode || ''
  }

  CleverTap.onUserLogin(onBoardData)

  CleverTap.getCleverTapID((error, cleverTapId) => {
    !error && setFireBaseUserProperty('ct_objectId', String(cleverTapId))
  })

  console.log('Sign in data: ', onBoardData)
  console.log(NativeModules.CTNativeDisplayModule)
  const data = await NativeModules.CTNativeDisplayModule.getCTDisplayUnits()
  console.log('Native data is: ', data)
  console.log(data, 'Not hello')

}

export const trackEventCleverTap = async(eventName, authDetails: any, extraParams:any = {}, firebaseEvent = true) => {
  const deviceParams = await getCommonParams()

  CleverTap.recordEvent(eventName,
    {
      userName: parseString(authDetails.userNickname),
      userId: parseString(authDetails?.userId),
      timeStamp: Date.now(),
      ...deviceParams,
      ...extraParams
    }
  )

  firebaseEvent && trackCustomEventFirebase(eventName, authDetails, extraParams)
}

export const trackEventCleverTapRegistration = async (userId: string|number, username: string, user: any, signUpCode?: string, method?: string) => {
  const onBoardData: any = {
    Identity: userId,
    Name: username,
    Email: user?.email || '',
    Phone: user?.phoneNumber || '',
    signUpCode: signUpCode || '',
    medium: 'App',
    source: method || ''
  }

  CleverTap.onUserLogin(onBoardData)

  const eventProps: any = {
    USER_ID: onBoardData.Identity,
    USERNAME: onBoardData.Name,
    EMAIL: onBoardData.Email,
    PHONE: onBoardData.Phone,
    SIGN_UP_CODE: onBoardData.signUpCode,
    ON_BOARDING_MEDIUM: onBoardData.medium,
    MODE: '',
    CHANNEL: '',
    SOURCE: onBoardData.source,
    LANDING_PAGE_URL: '',
  }
  trackEventCleverTap(TRACK_EVENTS.SIGNUP_SUCCESS, { userNickname: username, userId }, eventProps, false)

}
