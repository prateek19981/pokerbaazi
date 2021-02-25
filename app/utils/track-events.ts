import branch, { BranchEvent } from 'react-native-branch'
import { translate } from '../i18n'
import { deeplinkNavigate } from './deeplink-navigate'
import { getVersion } from './version'
import { Device } from './device'
import analytics from '@react-native-firebase/analytics'
import axios from 'axios'
import { config } from '@config'

// TODO: Remove console logs from this file

const handleBranchDeeplink = (appNavRef, params) => {
  console.log('branch params', params)

  if (params.redirection_type) {
    console.log('redirection_type', params.redirection_type)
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
        subGameType: ''
      }
    }
    branchDeepLinkItem.redirectionType = params.redirection_type
    branchDeepLinkItem.redirectionParams.redirectionUrl = params.redirection_url ? params.redirection_url : ''
    branchDeepLinkItem.redirectionParams.browserHeaderName = params.browser_header_name ? params.browser_header_name : 'PokerBaazi'
    branchDeepLinkItem.redirectionParams.tournamentName = params.tournament_name ? params.tournament_name : 'Tournament'
    if (params.redirection_type === "TOURNAMENT" && params.tournament_id && params.server_id && params.server_url) {
      branchDeepLinkItem.redirectionParams.tournamentId = params.tournament_name
      branchDeepLinkItem.redirectionParams.tournamentServerId = params.server_id
      branchDeepLinkItem.redirectionParams.tournamentServerUrl = params.server_url
      deeplinkNavigate(appNavRef, branchDeepLinkItem)
    } else if (params.redirection_type === "WEBLINK") {
      if (params.external_url && params.external_url === '0') {
        branchDeepLinkItem.redirectionParams.browserRedirection = 'internal'
      } else {
        branchDeepLinkItem.redirectionParams.browserRedirection = 'external'
      }
      deeplinkNavigate(appNavRef, branchDeepLinkItem)
    } else if (params.redirection_type === "GAMELISTING" && params.game_type) {
      branchDeepLinkItem.redirectionParams.gameType = params.game_type
      branchDeepLinkItem.redirectionParams.subGameType = params.sub_game_type ? params.sub_game_type : '1'
      deeplinkNavigate(appNavRef, branchDeepLinkItem)
    } else if (params.redirection_type === "SCREEN") {
      deeplinkNavigate(appNavRef, branchDeepLinkItem)
    } else {
      // Do nothing as this kind of redirection, our app does not support
      console.log('This kind of redirection, our app currently does not support')
    }
  }
}

const trackEventBranchRegistration = (userId, username, signUpCode = '') => {
  try {
    branch.setIdentity(userId.toString())
    const event = new BranchEvent(BranchEvent.CompleteRegistration)
    event.customData = {
      'userId': userId.toString(),
      'username': username.toString(),
      'signUpCode': signUpCode.toString(),
      'version': getVersion(),
      'buildType': Device.buildType.toString(),
    }
    const trackEventBranchRegistrationResponse = event.logEvent().then(() => {
      console.log('trackEventBranchRegistrationResponse', trackEventBranchRegistrationResponse, event)
    })
  } catch (e) {
    console.error('Exception in trackEventBranchRegistration', e)
    console.error('Tried user: ', userId, username, signUpCode)
  }
}

export const trackEventRegistration = (userId, username, signUpCode = '') => {
  // Branch registration tracking
  trackEventBranchRegistration(userId, username, signUpCode)
}

export const shareBranch = async (branchUniversalObject, messageHeader, messageBody) => {
  const shareOptions = { messageHeader: messageHeader, messageBody: messageBody }
  // const linkProperties = { feature: 'share', channel: 'RNApp' }
  // // eslint-disable-next-line @typescript-eslint/camelcase
  // const controlParams = { $desktop_url: 'http://example.com/home', $ios_url: 'http://example.com/ios' }
  // const { channel, completed, error } = await branchUniversalObject.showShareSheet(shareOptions, linkProperties, controlParams)
  const { channel, completed, error } = await branchUniversalObject.showShareSheet(shareOptions)
  return { channel, completed, error }
}

export const generateBranchObjectLink = async (title, contentDescription, customMetadata, feature, channel, campaign, desktopUrl) => {
  const branchUniversalObject = await branch.createBranchUniversalObject('canonicalIdentifier', {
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
    // eslint-disable-next-line @typescript-eslint/camelcase
    $desktop_url: desktopUrl
  }
  const { url } = await branchUniversalObject.generateShortUrl(linkProperties, controlParams)
  return { branchUniversalObject, url }
}

export const initBranch = async (appNavRef) => {
  await branch.subscribe(({ error, params, uri }) => {
    if (error) {
      console.error('Branch --> Error: ' + error)
      return
    }
    // params will never be null if error is null

    if (params['+non_branch_link']) {
      const nonBranchUrl = params['+non_branch_link']
      // Route non-Branch URL if appropriate.
      console.log('Branch --> App opened with nonBranchUrl', nonBranchUrl)
      return
    }

    if (!params['+clicked_branch_link']) {
      // Indicates initialization success and some other conditions.
      // No link was opened.
      console.log('Branch --> No link was opened.')
      return
    }

    // A Branch link was opened.
    // Route link based on data in params, e.g.

    // Get title and url for route
    const title = params.$og_title
    const url = params.$canonical_url
    const image = params.$og_image_url

    // Now push the view for this URL
    console.log('clicked_branch_link')
    handleBranchDeeplink(appNavRef, params)
  })
}

const trackCustomEventFirebase = async (userId = 0, username = "", eventName = "customEvent", eventData) => {
  await analytics().logEvent(eventName, {
    userId: userId,
    username: username,
    eventData: eventData,
  })
}

export const trackCustomEvent = async (userId, username, eventName, eventData) => {
  console.log('trackCustomEvent', userId, username, eventName, eventData)
  trackCustomEventFirebase(userId.toString(), username.toString(), eventName.toString(), eventData)
}

export const getAppConfig = async () => {
  const instance = axios.create({
    baseURL: config.APP_REMOTE_CONFIG.baseUrl,
    timeout: config.APP_REMOTE_CONFIG.timeout,
  })
  const response = await instance.get(config.APP_REMOTE_CONFIG.configFileName).then(function (response) {
    console.log(response.data)
    if (response.data.banners) {
      if (response.data.banners.tournament_list) {
        response.data.banners.tournament_list.map((item, index) => {
          console.log(index, item)
        })
      }
    }
  }).catch(function (error) {
    console.log(error)
  })
}
