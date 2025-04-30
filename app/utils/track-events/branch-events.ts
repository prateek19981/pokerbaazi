import { Logger } from '@baazi-games/rn-services-logger'

import { StoreRef } from '@models'
import { RNBranch } from '../../services/branch'

import { deeplinkNavigate } from '../deeplink-navigate'
import { convertValuesToString, parseString } from '../helper'
import { getAppInstanceId } from './firebase-events'

export const pendingDeeplink: { navigationData: any } = {
  navigationData: null
}

export const handleBranchDeeplink = (params: RNBranch.BranchParams) => {
  if (params.redirection_type) {
    const branchDeepLinkItem: ObjectType = {
      redirectionType: '',
      redirectionParams: {
        browserHeaderName: '',
        redirectionUrl: '',
        browserRedirection: '',
        tournamentId: '',
        isNGE: false,
        tournamentServerId: '',
        tournamentServerUrl: '',
        tournamentName: '',
        gameType: '',
        subGameType: '',
        signUpCode: '',
        inviteCode: '',
        showHeader: true,
        extraParams: {}
      }
    }
    branchDeepLinkItem.redirectionType = params.redirection_type
    branchDeepLinkItem.redirectionParams.redirectionUrl = params.redirection_url || ''
    branchDeepLinkItem.redirectionParams.browserHeaderName = params.browser_header_name || 'PokerBaazi'
    branchDeepLinkItem.redirectionParams.browserRedirection = params.external_url === '0' ? 'internal' : 'external'
    branchDeepLinkItem.redirectionParams.tournamentName = params.tournament_name || 'Tournament'
    branchDeepLinkItem.redirectionParams.tournamentId = params.tournament_id || ''
    branchDeepLinkItem.redirectionParams.isNGE = params.is_nge === '1'
    branchDeepLinkItem.redirectionParams.tournamentServerId = params.server_id || ''
    branchDeepLinkItem.redirectionParams.tournamentServerUrl = params.server_url || ''
    branchDeepLinkItem.redirectionParams.gameType = params.game_type || 'CASH'
    branchDeepLinkItem.redirectionParams.subGameType = params.sub_game_type || '1'
    branchDeepLinkItem.redirectionParams.signUpCode = params.sign_up_code || ''
    branchDeepLinkItem.redirectionParams.inviteCode = params.invite_code || ''
    branchDeepLinkItem.redirectionParams.showHeader = params.show_header !== '0'
    try {
      if (params.extra_params && typeof params.extra_params === 'string') {
        branchDeepLinkItem.redirectionParams.extraParams = JSON.parse(params.extra_params)
      }
    } catch (error) {
      Logger.warn(error, params.extra_params)
    }
    if (branchDeepLinkItem.redirectionType) {
      pendingDeeplink.navigationData = branchDeepLinkItem
      deeplinkNavigate(branchDeepLinkItem)
    } else {
      // Do nothing as this kind of redirection, our app does not support
      Logger.warn('This kind of redirection, our app currently does not support', params)
    }
  }
}

export const trackEventBranchRegistration = (userId, username, signUpCode, method, deviceParams) => {
  try {
    userId && RNBranch.default.setIdentity(parseString(userId))
    const event = new RNBranch.BranchEvent(RNBranch.BranchEvent.CompleteRegistration)
    event.customData = {
      'method': parseString(method),
      'userId': parseString(userId),
      'username': parseString(username),
      'signUpCode': parseString(signUpCode),
      'version': parseString(deviceParams?.pack_version),
      'buildType': parseString(deviceParams?.build_version),
      'deviceAdIdentifier': parseString(deviceParams?.device_ad_identifier)
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Logger.error(`trackEventBranchRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, signUpCode, method, deviceParams })}`, e)
  }
}

export const trackEventBranchPurchase = (userId, username, signUpCode, method, deviceParams) => {
  try {
    userId && RNBranch.default.setIdentity(parseString(userId))
    const event = new RNBranch.BranchEvent(RNBranch.BranchEvent.Purchase)
    event.customData = {
      'method': parseString(method),
      'userId': parseString(userId),
      'username': parseString(username),
      'signUpCode': parseString(signUpCode),
      'version': parseString(deviceParams?.pack_version),
      'buildType': parseString(deviceParams?.build_version),
      'deviceAdId': parseString(deviceParams?.device_ad_identifier)
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Logger.error(`trackEventBranchPurchase: ${e}, Tried user: ${JSON.stringify({ userId, username, signUpCode, method, deviceParams })}`, e)
  }
}

export const trackCustomBranchEvent = async (eventName = 'customEvent', extraParams: any = {}) => {
  const authDetails = StoreRef.store.AuthStore
  try {
    const event = new RNBranch.BranchEvent(eventName)
    event.customData = {
      'userId': parseString(authDetails?.userId),
      'username': parseString(authDetails?.username),
      'app_instance_id': await getAppInstanceId() || '',
      'user_login_status': parseString(authDetails.isLoggedIn),
      'user_registration_status': parseString(authDetails.isLoggedIn),
      ...convertValuesToString(extraParams)
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Logger.error(`trackCustomBranchEvent: ${e}, Tried user: ${JSON.stringify({ userId: authDetails?.userId, username: authDetails?.username, eventName, extraParams })}`, e)
  }
}

export const trackEventBranchAddToCart = (userId, username, signUpCode, method, deviceParams) => {
  try {
    userId && RNBranch.default.setIdentity(parseString(userId))
    const event = new RNBranch.BranchEvent(RNBranch.BranchEvent.AddToCart)
    event.customData = {
      'method': parseString(method),
      'userId': parseString(userId),
      'username': parseString(username),
      'signUpCode': parseString(signUpCode),
      'version': parseString(deviceParams?.pack_version),
      'buildType': parseString(deviceParams?.build_version),
      'deviceAdId': parseString(deviceParams?.device_ad_identifier)
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Logger.error(`trackEventBranchAddToCart: ${e}, Tried user: ${JSON.stringify({ userId, username, signUpCode, method, deviceParams })}`, e)
  }
}

export const trackEventBranchLogin = (userId, username, method, user, deviceParams) => {
  try {
    userId && RNBranch.default.setIdentity(parseString(userId))
    const event = new RNBranch.BranchEvent(RNBranch.BranchEvent.Login)
    event.customData = {
      'method': parseString(method),
      'userId': parseString(userId),
      'username': parseString(username),
      'version': parseString(deviceParams?.pack_version),
      'buildType': parseString(deviceParams?.build_version),
      'deviceAdId': parseString(deviceParams?.device_ad_identifier)
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Logger.error(`Exception in trackEventBranchLogin: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`, e)
  }
}

//
// export const shareBranch = async (branchUniversalObject, messageHeader, messageBody) => {
//   const shareOptions = { messageHeader: messageHeader, messageBody: messageBody }
//   // const linkProperties = { feature: 'share', channel: 'RNApp' }
//   // const controlParams = { $desktop_url: 'http://example.com/home', $ios_url: 'http://example.com/ios' }
//   // const { channel, completed, error } = await branchUniversalObject.showShareSheet(shareOptions, linkProperties, controlParams)
//   await branchUniversalObject.showShareSheet(shareOptions)
// }

export const generateBranchObjectLink = async (
  title: string,
  contentDescription: string,
  customMetadata: {
    extra_params?: string
    redirection_type?: string
    redirection_url?: string
    sign_up_code?: any
    invite_code?: string
  },
  feature: string,
  channel: string,
  campaign: string,
  desktopUrl: string,
  webUrl: string = '',
  customControlParams?: ObjectType
) => {
  const branchUniversalObject = await RNBranch.default.createBranchUniversalObject('canonicalIdentifier', {
    locallyIndex: true,
    title,
    contentDescription,
    contentMetadata: {
      customMetadata
    }
  })
  const linkProperties = {
    feature,
    channel,
    campaign
  }
  const controlParams = {
    $desktop_url: webUrl ?? desktopUrl,
    $ios_url: webUrl,
    $android_url: webUrl,
    $samsung_url: webUrl,
    $ipad_url: webUrl,
    $mobile_web_only: !!webUrl,
    $web_only: !!webUrl
  }
  // generateShortUrl is defined as void but it is returning URL object
  const { url } = await branchUniversalObject.generateShortUrl(linkProperties, customControlParams || controlParams)
  return { branchUniversalObject, url }
}

export const initBranch = () => RNBranch.default.subscribe(({ error, params /* uri */ }) => {
  if (error) {
    Logger.error('Branch --> Error: ' + error, error)
    return
  }
  // params will never be null if error is null

  if (params?.['+non_branch_link']) {
    // const nonBranchUrl = params['+non_branch_link']
    // Route non-Branch URL if appropriate.
    return
  }

  if (!params?.['+clicked_branch_link']) {
    // Indicates initialization success and some other conditions.
    // No link was opened.
    return
  }

  // A Branch link was opened.
  // Route link based on data in params, e.g.

  // Get title and url for route
  // const title = params.$og_title
  // const url = params.$canonical_url
  // const image = params.$og_image_url

  // Now push the view for this URL
  handleBranchDeeplink(params)
})

export const getBranchInstallParams = async () => await RNBranch.default.getLatestReferringParams()
