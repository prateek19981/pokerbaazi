import { DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'

import { CleverTap, Logger } from '@services'
import { parseString } from '../helper'
import { getCommonParams } from '../oauth-params'
import { PACK_VERSION } from '../version'
import { TRACK_EVENTS } from './events'
import { trackCustomEventFB } from './facebook-events'

import { setFireBaseUserProperty, trackCustomEventFirebase, trackCustomEventFirebaseWithJustEventData } from './firebase-events'
import { trackPlotlineEvent } from './plotline-events'

export const trackEventCleverTapOnBoard = (userId: string|number, username: string, user: any, deviceParams?: ObjectType) => {
  Logger.log(`CleverTapEvents::trackEventCleverTapRegistration - userId: ${userId}, username: ${username}`)
  const onBoardData: ObjectType = {
    Identity: userId,
    Name: username,
    Email: user?.email || '',
    Phone: user?.phoneNumber || '',
    medium: 'App',
    deviceAdIdentifier: parseString(deviceParams?.device_ad_identifier)

  }

  CleverTap.onUserLogin(onBoardData)
  CleverTap.profileSet({ pack_version: PACK_VERSION })

  CleverTap.getCleverTapID((error, cleverTapId) => {
    if (error) {
      Logger.error(`Error getting CT id - ${error}`, error)
    } else {
      setFireBaseUserProperty('ct_objectId', String(cleverTapId))
    }
  })
}

export const trackEventCleverTap = async (eventName: string, authDetails: any, extraParams: any = {}, firebaseEvent = true, plotlineEvent = false, facebookEvent = false) => {
  const deviceParams = await getCommonParams()
  Logger.log(`CleverTapEvents::trackEventCleverTap - eventName: ${eventName}`)
  CleverTap.recordEvent(eventName,
    {
      userName: parseString(authDetails?.userNickname),
      userId: parseString(authDetails?.userId),
      timeStamp: parseString(getFormattedDate(Date.now(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)),
      ...deviceParams,
      ...extraParams
    }
  )

  firebaseEvent && trackCustomEventFirebase(eventName, authDetails, extraParams)
  plotlineEvent && trackPlotlineEvent(eventName, extraParams)
  facebookEvent && trackCustomEventFB(eventName, authDetails, extraParams)
}

export const trackEventCleverTapWithJustExtraParams = (eventName: string, authDetails: any, extraParams: any = {}, firebaseEvent = true, plotlineEvent = false, facebookEvent = false) => {
  Logger.log(`CleverTapEvents::trackEventCleverTapWithJustExtraParams - eventName: ${eventName}`)

  CleverTap.recordEvent(eventName, extraParams)
  firebaseEvent && trackCustomEventFirebaseWithJustEventData(eventName, authDetails, extraParams)
  plotlineEvent && trackPlotlineEvent(eventName, extraParams)
  facebookEvent && trackCustomEventFB(eventName, authDetails, extraParams)

}

export const trackClevertapScreenViewedEvent = (eventName: string, authDetails: any, extraParams: any = {}, firebaseEvent = true) => {
  Logger.log(`CleverTapEvents::trackClevertapScreenViewedEvent - eventName: ${eventName}`)
  CleverTap.recordEvent(eventName,
    {
      userId: parseString(authDetails?.userId),
      timeStamp: parseString(getFormattedDate(Date.now(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)),
      ...extraParams
    }
  )
  firebaseEvent && trackCustomEventFirebase(eventName, authDetails, extraParams)
}

export const trackEventCleverTapRegistration = (userId: string|number, username: string, user: any, signUpCode?: string, method?: string, deviceParams?: ObjectType) => {
  Logger.log(`CleverTapEvents::trackEventCleverTapRegistration - userId: ${userId}, username: ${username}`)
  const onBoardData: any = {
    Identity: userId,
    Name: username,
    Email: user?.email || '',
    Phone: user?.phoneNumber || '',
    signUpCode: signUpCode || '',
    medium: 'App',
    AccountStatus: 'Active',
    poker_break_is_active: false,
    source: method || '',
    ab_group_user: Number(userId) % 32,
    deviceAdIdentifier: parseString(deviceParams?.device_ad_identifier)
  }

  CleverTap.onUserLogin(onBoardData)

  const eventProps: ObjectType = {
    USER_ID: onBoardData.Identity,
    USERNAME: onBoardData.Name,
    EMAIL: onBoardData.Email,
    PHONE: onBoardData.Phone,
    SIGN_UP_CODE: onBoardData.signUpCode,
    ON_BOARDING_MEDIUM: onBoardData.medium,
    MODE: '',
    CHANNEL: '',
    SOURCE: onBoardData.source,
    ab_group_event: Number(userId) % 32,
    LANDING_PAGE_URL: ''
  }
  trackEventCleverTap(TRACK_EVENTS.SIGNUP_SUCCESS, { userNickname: username, userId }, eventProps, false)

}
