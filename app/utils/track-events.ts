import analytics from '@react-native-firebase/analytics'

import { config } from '@config'

import { Logger } from '@baazi-games/rn-services-logger'
import { Sentry } from '../services/sentry'
import { CleverTap } from '../services/clevertap'
import { Shield } from '../services/shield-io'

import { deeplinkNavigate } from './deeplink-navigate'
import { getCommonParams } from './oauth-params'
import { Storage } from './storage'
import { RNBranch } from './rn-branch'
import { RNFbsdk } from './rn-fbsdk'
import { Device } from '@baazi-games/rn-utils-device'
import { DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'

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

  TEMPLATE_CHAT_MESSAGE_POSTED: "template_chat_message_posted",
  RAF_INVITE_AND_EARN: "raf_invite_and_earn",
  RAF_INVITE_AND_EARN_USER_STAYED_10S: "raf_invite_and_earn_user_stayed_10s",
  RAF_MORE_OPTIONS: "raf_more_options",
  RAF_WHATSAPP: "raf_whatsapp",
  RAF_CODE_COPY: "raf_code_copy",
  FANTASY_CLICK: "fantasy_click",
  CLAIM_PRACTICE_CHIPS: "claim_practice_chips",
  DEPOSIT_ATTEMPT: "deposit_attempt",
  FREE_GAMES_CLICK: "free_games_click",
  GAME_TABLE_OPEN: "game_table_open",
  ADD_CASH_FAILED: "add_cash_failed",
  ADD_CASH_PENDING: "add_cash_pending",
  ADD_CASH_SUCCESS: "add_cash_success",
  CASH_GAME_JOINED: "cash_game_joined",
  TOURNAMENT_JOINED: "tournament_joined",
  FREE_CASH_GAME_JOINED: "free_cash_game_joined",
  FREE_TOURNAMENT_JOINED: "free_tournament_joined",
  CASH_GAME_SEAT_TAKEN: "cash_game_seat_taken",
  TOURNAMENT_SEAT_TAKEN: "tournament_seat_taken",
  FREE_CASH_GAME_SEAT_TAKEN: "free_cash_game_seat_taken",
  FREE_TOURNAMENT_SEAT_TAKEN: "free_tournament_seat_taken",
  RAF_SCREEN_OPEN: "raf_screen_open",
  REGISTRATION: "registration",
  BAAZI_FAIR_PLAY_CLICK: "baazi_fair_play_click",
  HOW_PLAY_POKER_CLICKED: "how_play_poker_clicked",

  DRAWER_AVATAR_ICON_CLICKED: "DRAWER_AVATAR_ICON_CLICKED",
  GAME_CHAT_TEMPLATE_ICON_CLICKED: "GAME_CHAT_TEMPLATE_ICON_CLICKED",
  GAME_CHAT_TEMPLATE_MESSAGE_SENT: "GAME_CHAT_TEMPLATE_MESSAGE_SENT",
  GAME_CHAT_MESSAGE_SENT: "GAME_CHAT_MESSAGE_SENT",
  ACTIVE_TABLE_BADGE_CLICKED: "ACTIVE_TABLE_BADGE_CLICKED",
  CASH_STAKE_SELECTED: "CASH_STAKE_SELECTED",
  PRACTICE_STAKE_SELECTED: "PRACTICE_STAKE_SELECTED",
  CASH_LISTING_PRACTICE_STAKE_SELECTED: "CASH_LISTING_PRACTICE_STAKE_SELECTED",
  CASH_TABLE_SELECTED: "CASH_TABLE_SELECTED",
  CASH_FILTER_APPLIED: "CASH_FILTER_APPLIED",
  TOURNAMENT_SELECTED: "TOURNAMENT_SELECTED",
  TOURNAMENT_FILTER_APPLIED: "TOURNAMENT_FILTER_APPLIED",
  TOURNAMENT_REGISTER: "TOURNAMENT_REGISTER",
  TOURNAMENT_UNREGISTER: "TOURNAMENT_UNREGISTER",
  GAME_MENU_CLICKED: "GAME_MENU_CLICKED",
  GAME_STATS_CLICKED: "GAME_STATS_CLICKED",
  GAME_JOIN_SIMILAR_CLICKED: "GAME_JOIN_SIMILAR_CLICKED",
  GAME_HAND_HISTORY_CLICKED: "GAME_HAND_HISTORY_CLICKED",
  GAME_CHAT_CLICKED: "GAME_CHAT_CLICKED",
  GAME_TOPUP_SHORTCUT_CLICKED: "GAME_TOPUP_SHORTCUT_CLICKED",
  GAME_LEADERBOARD_SHORTCUT_CLICKED: "GAME_LEADERBOARD_SHORTCUT_CLICKED",
  GAME_MENU_TOPUP_CLICKED: "GAME_MENU_TOPUP_CLICKED",
  GAME_MENU_LEADERBOARD_CLICKED: "GAME_MENU_LEADERBOARD_CLICKED",
  GAME_MENU_THEME_SETTINGS_CLICKED: "GAME_MENU_THEME_SETTINGS_CLICKED",
  GAME_MENU_SETTINGS_CLICKED: "GAME_MENU_SETTINGS_CLICKED",
  GAME_THEME_APPLIED: "GAME_THEME_APPLIED",
  GAME_EMOJI_CLICKED: "GAME_EMOJI_CLICKED",
  GAME_THROWABLE_CLICKED: "GAME_THROWABLE_CLICKED",
  CASHIER_OFFERS_MANUAL_INPUT_CLICKED: "CASHIER_OFFERS_MANUAL_INPUT_CLICKED",
  CASHIER_OFFERS_MANUAL_INPUT_APPLIED: "CASHIER_OFFERS_MANUAL_INPUT_APPLIED",
  MARKETING_BANNER_CLICKED: "MARKETING_BANNER_CLICKED",
  CASH_GAMES_BANNER_CLICKED: "CASH_GAMES_BANNER_CLICKED",
  TOURNAMENTS_BANNER_CLICKED: "TOURNAMENTS_BANNER_CLICKED",
  PRACTICE_GAMES_BANNER_CLICKED: "PRACTICE_GAMES_BANNER_CLICKED",
  SIT_AND_GO_BANNER_CLICKED: "SIT_AND_GO_BANNER_CLICKED",
  PRIVATE_GAMES_BANNER_CLICKED: "PRIVATE_GAMES_BANNER_CLICKED",
  CASH_LEADERBOARD_BANNER_CLICKED: "CASH_LEADERBOARD_BANNER_CLICKED",
  CASH_LEADERBOARD_LIC_BANNER_CLICKED: "CASH_LEADERBOARD_LIC_BANNER_CLICKED",
  CASH_LEADERBOARD_CASH_SMASH_BANNER_CLICKED: "CASH_LEADERBOARD_CASH_SMASH_BANNER_CLICKED",
  TOURNAMENT_LEADERBOARD_BANNER_CLICKED: "TOURNAMENT_LEADERBOARD_BANNER_CLICKED",
  TINY_CAROUSEL_CLICKED: "TINY_CAROUSEL_CLICKED",
  HOME_SCREEN_ITEM_CLICKED: "HOME_SCREEN_ITEM_CLICKED",
  RECENTLY_PLAYED_CASH_ITEM_CLICKED: "RECENTLY_PLAYED_CASH_ITEM_CLICKED",
  SOCIAL_MEDIA_ITEM_CLICK: "social_media__ITEM__click",
  APP_APPEARANCE_CHANGE: "app_appearance_change",

  // NEW EVENTS
  APP_OPEN: 'app_open',
  SIGN_UP_BUTTON_CLICK: 'sign_up_button_click',
  LOGIN_BUTTON_CLICK: 'login_button_click',
  ENTER_CODE_BUTTON_CLICK: 'enter_code_button_click',
  SIGN_UP_DETAILS_ENTERED: 'sign_up_details_entered',
  SIGN_UP: 'sign_up',
  LOGIN_MOBILE_ENTERED: 'login_mobile_entered',
  LOGIN_EMAIL_DETAILS_ENTERED: 'login_email_details_entered',
  LOGIN: 'login',

  ADD_CASH_BUTTON_CLICK: 'add_cash_button_click',
  WITHDRAW_BUTTON_CLICK: 'withdraw_button_click',
  DEPOSIT_CODE_APPLIED: 'deposit_code_applied',
  DEPOSIT_CODE_SUCCESS: 'deposit_code_success',
  DEPOSIT_CODE_FAILED: 'deposit_code_failed',
  DEPOSIT_NAME_ENTERED: 'deposit_name_entered',
  PAYMENT_MODE_SELECTED: 'payment_mode_selected',
  PROCEED_TO_PAYMENT_CLICK: 'proceed_to_payment_click',
  ADD_CASH_REQUESTED: 'add_cash_requested',
  ADD_CASH_SUCCESSFUL: 'add_cash_successful',
  WITHDRAW_AMOUNT_ENTERED: 'withdraw_amount_entered',
  WITHDRAW_POPUP_CONTINUE: 'withdraw_popup_continue',
  WITHDRAW_POPUP_CANCEL: 'withdraw_popup_cancel',
  WITHDRAW_POPUP_CLOSE: 'withdraw_popup_close',
  WITHDRAW_OTP_VERIFIED: 'withdraw_otp_verified',
  WITHDRAWAL_REQUESTED: 'withdrawal_requested',
  WITHDRAW_REVERT_REQUESTED: 'withdraw_revert_requested',
  EMAIL_ADDRESS_VERIFIED: 'email_address_verified',
  KYC_POPUP_CLICK: 'kyc_popup_click',
  KYC_ADDRESS_PROOF_ENTERED: 'kyc_address_proof_entered',
  KYC_ADDRESS_PROOF_STARTED: 'kyc_address_proof_started',
  KYC_PAN_DETAILS_STARTED: 'kyc_pan_details_started',
  KYC_PAN_DETAILS_ENTERED: 'kyc_pan_details_entered',
  KYC_BANK_DETAILS_STARTED: 'kyc_bank_details_started',
  KYC_BANK_DETAILS_ENTERED: 'kyc_bank_details_entered',
  KYC_SUCCESSFUL: 'kyc_successful',
  SHARE: 'share',

  // POKER SCHOOL EVENTS
  POKER_SCHOOL_LANGUAGE_CHOICE: "language_choice",
  POKER_SCHOOL_COURSE_CLICKED: "course_clicked",
  POKER_SCHOOL_COURSE_COMPLETED: "course_completed",

  // TRUECALLER EVENTS
  TRUECALLER_INITIATED_BY_USER: "Truecaller_initiated_by_User",
  TRUECALLER_DETECTED: "Truecaller_detected",
  TRUECALLER_ACCEPTED: "Trucaller_accepted",
  TRUECALLER_DENIED: "Truecaller_denied",
  TRUECALLER_LOGIN_SUCCESSFUL: "Truecaller_Login_Succesful",
  TRUECALLER_SIGNUP_SUCCESSFUL: "Truecaller_signup_successful",

  INVITE_CODE_APPLIED_DEEPLINK: "invite_code_applied_deeplink",
  INVITE_CODE_CLICKED_CASHIER: "invite_code_clicked_cashier",
  INVITE_CODE_ENTERED_CASHIER: "invite_code_entered_cashier",
  INVITE_CODE_APPLIED_CASHIER: "invite_code_applied_cashier",
  INVITE_CODE_INVALID_CASHIER: "invite_code_invalid_cashier",

  ENTER_PHONE_NUMBER: "enter_phone_number",
  OTP_SENT: "otp_sent",
  OTP_VERIFICATION_UNSUCCESSFUL: "otp_verification_unsuccessful",
  OTP_VERIFICATION_SUCCESSFUL: "otp_verification_successful",

  // POKER FREE EVENTS
  POKER_FREE_VIP_CLICKED: "VIP_banner_clicked",

  // APP OPEN SCRIPT
  TVC_CAMPAIGN: "tvc_campaign",

  // Clevertap Events
  COMPLETE_REGISTRATION: "complete_registration",
  FIRST_DEPOSIT: "first_deposit",
  JOIN_CASH_TABLE_SUCCESS: "join_cash_table_success",
  TOURNAMENT_REGISTRATION_SUCCESS: "tournament_registration_sucess"
}

const parseString = (value:any) => {
  return String(value ?? '')
}

export const getAppInstanceId = async () => {
  return await analytics().getAppInstanceId()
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
      Logger.warn('This kind of redirection, our app currently does not support', params)
    }
  }
}

const trackEventBranchRegistration = async (userId, username, signUpCode, method, deviceParams) => {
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

const trackEventBranchPurchase = async (userId, username, signUpCode, method, deviceParams) => {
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

const trackEventBranchAddToCart = async (userId, username, signUpCode, method, deviceParams) => {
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

const trackEventBranchLogin = async (userId, username, method, user, deviceParams) => {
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

const trackEventShieldLogin = async (userId, username, method, user, deviceParams) => {
  try {
    await Shield.sendShieldAttributes("LOGIN", userId, username, method, deviceParams)
  } catch (e) {
    Sentry.log(`Exception in trackEventShieldLogin: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}

const trackEventShieldRegistration = async (userId, username, signUpCode, method, deviceParams) => {
  try {
    await Shield.sendShieldAttributes("REGISTER", userId, username, method, deviceParams)
  } catch (e) {
    Sentry.log(`Exception in trackEventShieldRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}

const trackEventFirebaseRegistration = async (userId, username, signUpCode, method, deviceParams) => {
  try {
    if (userId) {
      await analytics().setUserId(parseString(userId))
    }
    await analytics().logSignUp({ method: parseString(method) })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}

const trackEventFirebaseLogin = async (userId, username, method, user, deviceParams) => {
  try {
    if (userId) {
      await analytics().setUserId(parseString(userId))
    }
    await analytics().logLogin({ method: parseString(method) })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseLogin: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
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

export const trackEventCleverTap = async(eventName, authDetails: any, extraParams:any = {}) => {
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
}

export const trackCustomEventFB = async (eventName:string, authDetails, params?:any) => {
  const deviceParams = await getCommonParams()
  RNFbsdk.AppEventsLogger.logEvent(eventName, {
    userName: authDetails?.userName || '',
    userId: authDetails?.userId || '',
    ...deviceParams,
    ...params
  })
}

export const trackEventRegistration = async (userId, username, user, signUpCode = '', method = '') => {
  const deviceParams = await getCommonParams()
  await trackEventBranchRegistration(userId, username, signUpCode, method, deviceParams)
  await trackEventFirebaseRegistration(userId, username, signUpCode, method, deviceParams)
  await trackEventShieldRegistration(userId, username, signUpCode, method, deviceParams)
  await trackEventCleverTapRegistration(userId, username, user, signUpCode)
  await trackCustomEventFB(TRACK_EVENTS.REGISTRATION, { userNickname: username, userId })
}

export const trackEventLogin = async (userId, username, user, method) => {
  const deviceParams = await getCommonParams()
  await trackEventBranchLogin(userId, username, method, user, deviceParams)
  await trackEventFirebaseLogin(userId, username, method, user, deviceParams)
  await trackEventShieldLogin(userId, username, method, user, deviceParams)
  await trackEventCleverTapOnBoard(userId, username, user)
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
    handleBranchDeeplink(navigation, params, isLoggedIn)
  })
}

export const loadFirebaseMessagingTokenFromAsync = async () => {
  const token = await Storage.loadString(config.FIREBASE_CONFIG.notificationTokenStorageKey, Device.isRelease)
  if (token) return token
  return ""
}

const trackCustomEventFirebase = async (authDetails: any, eventName = "customEvent", eventData: any = {}) => {
  try {
    const data = {
      ...eventData,
      app_instance_id: await getAppInstanceId(),
      user_ID: parseString((authDetails?.userId)),
      user_login_status: parseString(!!authDetails.isLoggedIn),
      user_registration_status: parseString(!!authDetails.isLoggedIn),
      hit_timestamp: parseString(getFormattedDate(Date.now(), DATE_FORMAT.E_LLL_dd_yyyy_HH_mm_ss_z))
    }

    if (authDetails?.userId) {
      analytics().setUserId(parseString((authDetails.userId)))
    }
    await analytics().logEvent(eventName, data)

  } catch (e) {
    Sentry.log(`trackCustomEventFirebase: ${e}, Tried user: ${JSON.stringify({ authDetails, eventName, eventData })}`)
  }
}

const trackScreenViewFirebase = (screenView: string) => {
  analytics().logScreenView({ 'screen_name': screenView, 'screen_class': screenView })
}

export const trackCustomEvent = (eventName: string, authDetails: any, eventData: any = {}) => {
  trackCustomEventFirebase(authDetails, eventName, eventData)
}

export const trackScreenView = (screenView: string) => {
  trackScreenViewFirebase(screenView)
}

export const getBranchInstallParams = async () => {
  const installParams = await RNBranch.default.getFirstReferringParams()
  return installParams
}
