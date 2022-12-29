import { Logger } from '@baazi-games/rn-services-logger'

import { Sentry } from '../../services/sentry'
import { RNBranch } from '../../services/branch'
import { deeplinkNavigate } from '../deeplink-navigate'
import { convertValuesToString, parseString } from '../helper'
import { getAppInstanceId } from './firebase-events'

export const pendingDeeplink = {
  navigationData: null
}

export const handleBranchDeeplink = (navigation, params, store) => {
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
    branchDeepLinkItem.redirectionParams.tournamentServerId = params.server_id || ''
    branchDeepLinkItem.redirectionParams.tournamentServerUrl = params.server_url || ''
    branchDeepLinkItem.redirectionParams.gameType = params.game_type || 'CASH'
    branchDeepLinkItem.redirectionParams.subGameType = params.sub_game_type || '1'
    branchDeepLinkItem.redirectionParams.signUpCode = params.sign_up_code || ''
    branchDeepLinkItem.redirectionParams.inviteCode = params.invite_code || ''
    branchDeepLinkItem.redirectionParams.showHeader = params.show_header !== '0'
    try {
      branchDeepLinkItem.redirectionParams.extraParams = params.extra_params ? JSON.parse(params.extra_params) : {}
    } catch (error) {
      Logger.warn(error, params.extra_params)
    }
    if (
      (params.redirection_type === 'TOURNAMENT' && params.tournament_id && params.server_id && params.server_url) ||
      params.redirection_type === 'WEBLINK' ||
      params.redirection_type === 'GAMELISTING' ||
      params.redirection_type === 'SCREEN' ||
      params.redirection_type === 'MODAL'
    ) {
      pendingDeeplink.navigationData = branchDeepLinkItem
      deeplinkNavigate(navigation, branchDeepLinkItem, store)
    } else {
      // Do nothing as this kind of redirection, our app does not support
      Logger.warn('This kind of redirection, our app currently does not support', params)
    }
  }
}

export const trackEventBranchRegistration = async (userId, username, signUpCode, method, deviceParams) => {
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
    Sentry.log(`trackEventBranchRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, signUpCode, method, deviceParams })}`)
  }
}

export const trackEventBranchPurchase = async (userId, username, signUpCode, method, deviceParams) => {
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
    Sentry.log(`trackEventBranchPurchase: ${e}, Tried user: ${JSON.stringify({ userId, username, signUpCode, method, deviceParams })}`)
  }
}

export const trackCustomBranchEvent = async (eventName = 'customEvent', authDetails: any, extraParams:any = {}) => {
  try {
    const event = new RNBranch.BranchEvent(eventName)
    event.customData = {
      'userId': parseString(authDetails?.userId),
      'username': parseString(authDetails?.username),
      'app_instance_id': await getAppInstanceId(),
      'user_login_status': parseString(!!authDetails.isLoggedIn),
      'user_registration_status': parseString(!!authDetails.isLoggedIn),
      ...convertValuesToString(extraParams)
    }
    event.logEvent().then(() => {})
  } catch (e) {
    Sentry.log(`trackCustomBranchEvent: ${e}, Tried user: ${JSON.stringify({ authDetails, eventName, extraParams })}`)
  }
}

export const trackEventBranchAddToCart = async (userId, username, signUpCode, method, deviceParams) => {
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
    Sentry.log(`trackEventBranchAddToCart: ${e}, Tried user: ${JSON.stringify({ userId, username, signUpCode, method, deviceParams })}`)
  }
}

export const trackEventBranchLogin = async (userId, username, method, user, deviceParams) => {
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
    Sentry.log(`Exception in trackEventBranchLogin: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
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

export const generateBranchObjectLink = async (title, contentDescription, customMetadata, feature, channel, campaign, desktopUrl) => {
  const branchUniversalObject = await RNBranch.default.createBranchUniversalObject('canonicalIdentifier', {
    locallyIndex: true,
    title,
    contentDescription,
    contentMetadata: {
      customMetadata,
    },
  })
  const linkProperties = {
    feature,
    channel,
    campaign,
  }
  const controlParams = {
    $desktop_url: desktopUrl
  }
  // generateShortUrl is defined as void but it is returning URL object
  const { url } = await branchUniversalObject.generateShortUrl(linkProperties, controlParams)
  return { branchUniversalObject, url }
}

export const initBranch = async (navigation, store) => {
  return RNBranch.default.subscribe(async ({ error, params, /* uri */ }) => {
    if (error) {
      Logger.error('Branch --> Error: ' + error)
      return
    }
    // params will never be null if error is null

    if (params['+non_branch_link']) {
      // const nonBranchUrl = params['+non_branch_link']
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
    // const title = params.$og_title
    // const url = params.$canonical_url
    // const image = params.$og_image_url

    // Now push the view for this URL
    handleBranchDeeplink(navigation, params, store)
  })
}

export const getBranchInstallParams = async () => {
  return await RNBranch.default.getLatestReferringParams()
}
