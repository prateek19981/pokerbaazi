import { NativeModules } from 'react-native'
import analytics from '@react-native-firebase/analytics'
import messaging from '@react-native-firebase/messaging'
import { config } from '@config'
import { deeplinkNavigate } from './deeplink-navigate'
import { Device } from './device'
import { getCommonParams } from './oauth-params'
import { Storage } from './storage'
import { Sentry } from '../services/sentry'
import { Hansel } from '../services/hansel-io'
import { CleverTap } from '../services/clevertap'
import { RNBranch } from './rn-branch'
import { RNFbsdk } from './rn-fbsdk'

export const TRACK_EVENTS = {
  USER_REGISTER: 'user_register',
  USER_REGISTRATION_FAILED: 'user_registration_failed',
  USER_LOGIN: 'user_login',
  PAGE_LOAD: 'page_load',
  HOME_BANNER_CLOSE: 'home_banner_close',
  HOME_BANNER_PRESS: 'home_banner_press',
  MORE_TAB_PRESS: 'more_tab_press',
  PROFILE_MENU_PRESS: 'profile_menu_press',
  KYC_BANNER_PRESS: 'kyc_banner_press',
}

export const USER_PROFILE = {
  USER_ID: 'user_id',
  USER_NAME: 'user_name',
  KYC_STATUS: 'kyc_status',
}

const handleBranchDeeplink = (navigation, params, isLoggedIn) => {
  if (params.redirection_type) {
    const branchDeepLinkItem = {
      redirectionType: '',
      redirectionParams: {
        browserHeaderName: '',
        redirectionUrl: '',
        browserRedirection: '',
        tournamentId: '',
        tournamentServerId: '',
        tournamentServerUrl: '',
        tournamentName: '',
        gameType: '',
        subGameType: '',
        signUpCode: '',
        inviteCode: ''
      }
    }
    branchDeepLinkItem.redirectionType = params.redirection_type
    branchDeepLinkItem.redirectionParams.redirectionUrl = params.redirection_url ? params.redirection_url : ''
    branchDeepLinkItem.redirectionParams.browserHeaderName = params.browser_header_name ? params.browser_header_name : 'PokerBaazi'
    branchDeepLinkItem.redirectionParams.browserRedirection = params.external_url ? (params.external_url === '0' ? 'internal' : 'external') : 'external'
    branchDeepLinkItem.redirectionParams.tournamentName = params.tournament_name ? params.tournament_name : 'Tournament'
    branchDeepLinkItem.redirectionParams.tournamentId = params.tournament_id ? params.tournament_id : ''
    branchDeepLinkItem.redirectionParams.tournamentServerId = params.server_id ? params.server_id : ''
    branchDeepLinkItem.redirectionParams.tournamentServerUrl = params.server_url ? params.server_url : ''
    branchDeepLinkItem.redirectionParams.gameType = params.game_type ? params.game_type : 'CASH'
    branchDeepLinkItem.redirectionParams.subGameType = params.sub_game_type ? params.sub_game_type : '1'
    branchDeepLinkItem.redirectionParams.signUpCode = params.sign_up_code ? params.sign_up_code : ''
    branchDeepLinkItem.redirectionParams.inviteCode = params.invite_code ? params.invite_code : ''
    if (
      (params.redirection_type === "TOURNAMENT" && params.tournament_id && params.server_id && params.server_url) ||
      params.redirection_type === "WEBLINK" ||
      params.redirection_type === "GAMELISTING" ||
      params.redirection_type === "SCREEN"
    ) {
      deeplinkNavigate(navigation, branchDeepLinkItem, isLoggedIn).then(() => {})
    } else {
      // Do nothing as this kind of redirection, our app does not support
      console.warn('This kind of redirection, our app currently does not support')
    }
  }
}

const trackEventBranchRegistration = async (userId, username, signUpCode, method, deviceParams) => {
  try {
    RNBranch.default.setIdentity(userId.toString())
    const event = new RNBranch.BranchEvent(RNBranch.BranchEvent.CompleteRegistration)
    event.customData = {
      'method': method.toString(),
      'userId': userId.toString(),
      'username': username.toString(),
      'signUpCode': signUpCode.toString(),
      'version': deviceParams.pack_version.toString(),
      'buildType': deviceParams.build_version.toString()
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Sentry.log(`trackEventBranchRegistration: ${e}, Tried user: ${{ userId, username, signUpCode, method, deviceParams }}`)
    console.error('Exception in trackEventBranchRegistration', e)
    console.error('Tried user: ', userId, username, signUpCode, method, deviceParams)
  }
}

const trackEventHanselRegistration = async (userId, username, method, deviceParams) => {
  Hansel.trackEvent(TRACK_EVENTS.USER_REGISTER, { userId, username, method, deviceParams })
}

const trackEventBranchLogin = async (userId, username, method, user, deviceParams) => {
  try {
    RNBranch.default.setIdentity(userId.toString())
    const event = new RNBranch.BranchEvent(RNBranch.BranchEvent.Login)
    event.customData = {
      'method': method.toString(),
      'userId': userId.toString(),
      'username': username.toString(),
      'version': deviceParams.pack_version.toString(),
      'buildType': deviceParams.build_version.toString()
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Sentry.log(`Exception in trackEventBranchLogin: ${e}, Tried user: ${{ userId, username, method, deviceParams }}`)
    console.error('Exception in trackEventBranchLogin', e)
    console.error('Tried user: ', userId, username, method, deviceParams)
  }
}

const trackEventFirebaseRegistration = async (userId, username, signUpCode, method, deviceParams) => {
  try {
    await analytics().setUserId(userId.toString())
    await analytics().logSignUp({
      method: method.toString()
    })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseRegistration: ${e}, Tried user: ${{ userId, username, method, deviceParams }}`)
    console.error('Exception in trackEventFirebaseRegistration', e)
    console.error('Tried user: ', userId, username, signUpCode, method, deviceParams)
  }
}

const trackEventFirebaseLogin = async (userId, username, method, user, deviceParams) => {
  try {
    await analytics().setUserId(userId.toString())
    await analytics().logLogin({
      method: method.toString()
    })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseLogin: ${e}, Tried user: ${{ userId, username, method, deviceParams }}`)
    console.error('Exception in trackEventFirebaseLogin', e)
    console.error('Tried user: ', userId, username, method, deviceParams)
  }
}

const trackEventHanselLogin = async (userId, username, method, user, deviceParams) => {
  Hansel.trackEvent(TRACK_EVENTS.USER_LOGIN, { userId, username, method, deviceParams })
}

const trackEventCleverTapOnBoard = async (userId: string|number, username: string, user: any, signUpCode?: string) => {
  const onBoardData: any = {
    Identity: userId,
    Name: username,
    Email: user?.email || '',
    Phone: user?.phoneNumber || '',
    medium: 'App',
    signUpCode: signUpCode || ''
  }

  CleverTap.onUserLogin(onBoardData)
}

const trackEventCleverTapRegistration = async (userId: string|number, username: string, user: any, signUpCode?: string) => {
  const onBoardData: any = {
    Identity: userId,
    Name: username,
    Email: user?.email || '',
    Phone: user?.phoneNumber || '',
    signUpCode: signUpCode || '',
    medium: 'App'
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
    SOURCE: '',
    LANDING_PAGE_URL: '',
  }

  CleverTap.recordEvent('SIGNUP_SUCCESS', eventProps)

}

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const trackEventCleverTap = async(eventName, userName, userId) => {
  const deviceParams = await getCommonParams()
  const timeStamp = Date.now()
  CleverTap.recordEvent(eventName, { userName, userId, timeStamp, ...deviceParams })
}

export const trackCustomEventFB = async (eventName:string, userName:string, userId:string, params?:any) => {
  const deviceParams = await getCommonParams()
  RNFbsdk.AppEventsLogger.logEvent(eventName, { userName, userId, ...deviceParams, ...params })
}

export const trackEventRegistration = async (userId, username, user, signUpCode = '', method = '') => {
  const deviceParams = await getCommonParams()
  await trackEventBranchRegistration(userId, username, signUpCode, method, deviceParams)
  await trackEventFirebaseRegistration(userId, username, signUpCode, method, deviceParams)
  await trackEventHanselRegistration(userId, username, method, deviceParams)
  await trackEventCleverTapRegistration(userId, username, user, signUpCode)
  await trackCustomEventFB('trackingEventNames.registration', username, userId)
}

export const trackEventLogin = async (userId, username, user, method) => {
  const deviceParams = await getCommonParams()
  await trackEventBranchLogin(userId, username, method, user, deviceParams)
  await trackEventFirebaseLogin(userId, username, method, user, deviceParams)
  await trackEventHanselLogin(userId, username, method, user, deviceParams)
  await trackEventCleverTapOnBoard(userId, username, user)
}

export const shareBranch = async (branchUniversalObject, messageHeader, messageBody) => {
  const shareOptions = { messageHeader: messageHeader, messageBody: messageBody }
  // const linkProperties = { feature: 'share', channel: 'RNApp' }
  // const controlParams = { $desktop_url: 'http://example.com/home', $ios_url: 'http://example.com/ios' }
  // const { channel, completed, error } = await branchUniversalObject.showShareSheet(shareOptions, linkProperties, controlParams)
  await branchUniversalObject.showShareSheet(shareOptions)
}

export const generateBranchObjectLink = async (title, contentDescription, customMetadata, feature, channel, campaign, desktopUrl) => {
  const branchUniversalObject = await RNBranch.default.createBranchUniversalObject('canonicalIdentifier', {
    locallyIndex: true,
    title: title,
    contentDescription: contentDescription,
    contentMetadata: {
      customMetadata: customMetadata,
    },
  })
  const linkProperties = {
    feature: feature,
    channel: channel,
    campaign: campaign,
  }
  const controlParams = {
    $desktop_url: desktopUrl
  }
  // generateShortUrl is defined as void but it is returning URL object
  const { url } = await branchUniversalObject.generateShortUrl(linkProperties, controlParams)
  return { branchUniversalObject, url }
}

export const initBranch = async (navigation, isLoggedIn) => {
  return RNBranch.default.subscribe(async ({ error, params, /* uri */ }) => {
    if (error) {
      console.error('Branch --> Error: ' + error)
      return
    }
    // params will never be null if error is null

    if (params['+non_branch_link']) {
      const nonBranchUrl = params['+non_branch_link']
      // Route non-Branch URL if appropriate.
      return
    }

    if (!params['+clicked_branch_link']) {
      // Indicates initialization success and some other conditions.
      // No link was opened.
      return
    }

    // A Branch link was opened.
    // Route link based on data in params, e.g.

    // Get title and url for route
    const title = params.$og_title
    const url = params.$canonical_url
    const image = params.$og_image_url

    // Now push the view for this URL
    handleBranchDeeplink(navigation, params, isLoggedIn)
  })
}

const onFirebaseNotificationOpenedApp = async () => {
  messaging().onNotificationOpenedApp(remoteMessage => {
    // navigation.navigate(remoteMessage.data.type)
  })
}

const getInitialFirebaseNotification = async () => {
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        // setInitialRoute(remoteMessage.data.type) // e.g. "Settings"
      }
      // setLoading(false)
    })
}

export const subscribeNotificationTopic = async (topicName: any) => {
  messaging()
    .subscribeToTopic(topicName)
    .then(() => {})
}

export const unsubscribeNotificationTopic = async (topicName: any) => {
  await messaging().unsubscribeFromTopic(topicName)
}
const getFirebaseNotificationToken = async () => {
  messaging()
    .getToken()
    .then(token => {
      Storage.saveString(config.FIREBASE_CONFIG.notificationTokenStorageKey, token, Device.isRelease)
    })
  messaging().onTokenRefresh(token => {
    Storage.saveString(config.FIREBASE_CONFIG.notificationTokenStorageKey, token, Device.isRelease)
  })
}

const requestUserPermission = async () => {
  const authStatus = await messaging().requestPermission()
  return authStatus === messaging.AuthorizationStatus.AUTHORIZED || authStatus === messaging.AuthorizationStatus.PROVISIONAL

}

export const loadFirebaseMessagingTokenFromAsync = async () => {
  const token = await Storage.loadString(config.FIREBASE_CONFIG.notificationTokenStorageKey, Device.isRelease)
  if (token) return token
  return ""
}

export const initFirebaseMessaging = async () => {

  let subscriptionConfig = config.FIREBASE_CONFIG.defaultTopic
  if (Device.isIOS) subscriptionConfig = config.FIREBASE_CONFIG.defaultIOSTopic
  if (Device.isAndroid) subscriptionConfig = config.FIREBASE_CONFIG.defaultAndroidTopic

  const enabled = await requestUserPermission()
  if (enabled) {
    await subscribeNotificationTopic(subscriptionConfig)
    await getFirebaseNotificationToken()
    await onFirebaseNotificationOpenedApp()
    await getInitialFirebaseNotification()
  }
}

const trackCustomEventFirebase = async (authDetails: any, eventName = "customEvent", eventData: any) => {
  try {
    await analytics().setUserId(authDetails.userId.toString())
    await analytics().logEvent(eventName.toString(), {
      userId: authDetails.userId.toString(),
      username: authDetails.userNickname.toString(),
      eventData: eventData.toString(),
    })
  } catch (e) {
    Sentry.log(`trackCustomEventFirebase: ${e}, Tried user: ${{ authDetails, eventName, eventData }}`)
    console.error('Exception in trackCustomEventFirebase', e)
    console.error('Tried user: ', authDetails, eventName, eventData)
  }
}

const trackScreenViewFirebase = (screenView: string) => {
  analytics().logScreenView({
    'screen_name': screenView,
    'screen_class': screenView,
  }).then(() => {})
}

const trackScreenViewHansel = (screenView: string) => {
  NativeModules.HanselRn.onUnsetScreen()
  NativeModules.HanselRn.onSetScreen(screenView)
  Hansel.trackEvent(TRACK_EVENTS.PAGE_LOAD, { pageName: screenView })
}

export const trackCustomEventHansel = (eventName: string, eventData: any) => {
  Hansel.trackEvent(eventName, eventData)
}

export const updateUserProfileHansel = (profilePayload: any) => {
  Hansel.updateUserProfile(profilePayload)
}

export const trackCustomEvent = (authDetails: any, eventName: string, eventData: any) => {
  trackCustomEventFirebase(authDetails, eventName, eventData).then(() => {})
}

export const trackScreenView = (screenView: string) => {
  trackScreenViewFirebase(screenView)
  trackScreenViewHansel(screenView)
}
