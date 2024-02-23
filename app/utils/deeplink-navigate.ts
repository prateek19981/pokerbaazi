import { Alert, Linking } from 'react-native'
import { parseBool } from '@baazi-games/js-common-utils'
import { StackActions } from '@react-navigation/native'
import { Storage } from '@baazi-games/rn-utils-storage'

import {
  CASH_LOBBY_LISTING_SCREENS,
  FREEROLL_PRACTICE_TABS,
  GUEST_SCREENS,
  PRACTICE_LOBBY_LISTING_SCREENS,
  TOURNEY_LISTING_SCREENS,
} from '../constants/navigation.constants'
import { GAME_LIST_TYPE } from '../constants/games.contants'
import { config } from '@config'
import { colors } from '@theme'
import { ChatBot, RNBranch } from '@services'
import { RootStore, StoreRef } from '@models'
import { translate } from '@translate'

import { openFullInternalBrowser } from './in-app-browser'
import { dialPhoneNumber } from './phone-number'
import { TRACK_EVENTS, trackEventCleverTap } from './track-events'
import { GameLobbyUtils } from '@utils'
import { BottomSheetDialogProps } from '@components'

const LOBBY_LISTING_SCREENS = [
  ...CASH_LOBBY_LISTING_SCREENS,
  ...TOURNEY_LISTING_SCREENS,
  ...PRACTICE_LOBBY_LISTING_SCREENS,
]

export const REDIRECTION_TYPE = {
  SCREEN: 'SCREEN',
  DEEPLINK: 'DEEPLINK',
  WEBLINK: 'WEBLINK',
  MODAL: 'MODAL',
  DIAL_NUMBER: 'DIAL_NUMBER',
  SEND_MAIL: 'SEND_MAIL',
  CHAT_BOT: 'CHAT_BOT',
  GAMELISTING: 'GAMELISTING',
  TOURNAMENT: 'TOURNAMENT',
  HAND_REPLAYER: 'HAND_REPLAYER',
  EXIT: 'EXIT',
}

const SCREEN_MAPPING = {
  MyCareerTab: 'PokerShots'
}

const isCustomAlert = (extraParams: ExtraParamsType) => {
  return !!parseBool(extraParams?.showCustomAlert || false) && extraParams?.header && extraParams?.message
}

const isDefaultAlert = (extraParams: ExtraParamsType) => {
  return !!parseBool(extraParams?.showAlert || false) && extraParams?.alertText
}

const isAlert = (item: DeeplinkNavigationDataType) => {
  if (isCustomAlert(item?.redirectionParams?.extraParams)) {
    const { header, message, imageUri = '', footerText = '', alertImageStyle } = item.redirectionParams.extraParams
    const imageSource = imageUri ? { uri: imageUri } : null
    let footerButtons
    if (footerText) {
      footerButtons = [{ text: footerText }]
    }
    let customImageStyle
    if (alertImageStyle && JSON.parse(alertImageStyle)) {
      customImageStyle = JSON.parse(alertImageStyle)
    }
    const data: BottomSheetDialogProps = { header, message, imageSource, footerButtons, imageStyle: customImageStyle, children: null, enableDynamicSizing: true }
    StoreRef.store.ToasterStore.showBottomSheetDialog(data, { translate: false })
    return true
  } else if (isDefaultAlert(item?.redirectionParams?.extraParams)) {
    Alert.alert('', item?.redirectionParams?.extraParams?.alertText)
    return true
  }
  return false
}

const isTutorialScreen = (item: DeeplinkNavigationDataType) => {
  return item.redirectionParams?.redirectionUrl === 'InteractiveTutorial' || item.redirectionParams?.redirectionUrl === 'TutorialStartScreen'
}

const handleCleverTapEvent = (store: any, source: string) => {
  trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_BANNER_CLICKED, store.AuthStore, { source, screenName: store.NavigationState?.currentRouteName })
}

const handleLobbyListingNavigation = (route:string, params: ObjectType, navigation: NavigationType, replace = false) => {
  if (replace) {
    navigation.dispatch(StackActions.replace(route, params))
  } else {
    navigation.navigate(route, params)
  }
}

export const deeplinkNavigate = async (navigation: NavigationType, item: DeeplinkNavigationDataType, store: RootStore, source = '', customData = {}, launchMessage = "") => {
  const isLoggedIn = store.AuthStore.isLoggedIn

  if (isAlert(item)) {
    return
  }

  if ([item.redirectionType, item.redirectionParams?.redirectionUrl].includes(REDIRECTION_TYPE.CHAT_BOT)) {
    const { personalInformation } = store.UserStore
    const { uuid, username, mobile, email, firstName, lastName } = personalInformation
    const { supportConfig } = store.AppStaticConfigStore

    if (supportConfig?.haptikEnabled) {
      ChatBot.startChat(
        uuid,
        username,
        mobile,
        email,
        {
          ...customData,
          firstName: String(firstName || 'NA'),
          lastName: String(lastName || 'NA'),
        },
        launchMessage,
      )
    } else {
      const queryString = store.UserStore.getProfileQueryString()
      navigation.navigate('BrowserView', {
        uri: `${config.CHAT_WITH_US}?${queryString}`,
        title: 'Helpdesk',
        showHeader: false,
      })
    }
    return
  }

  if (item.redirectionType && item.redirectionType === REDIRECTION_TYPE.EXIT) {
    navigation.goBack()
    return
  }

  if (!item.redirectionType || !item.redirectionParams || !navigation) {
    return
  }

  let canNavigate = true
  if (isLoggedIn) {
    if (item.redirectionParams.redirectionUrl && GUEST_SCREENS.includes(item.redirectionParams.redirectionUrl)) {
      // Logger.warn('Cannot navigate to a pre-login screen since user is logged in')
      canNavigate = false
    }
  } else {
    if (item.redirectionType === REDIRECTION_TYPE.SCREEN && !GUEST_SCREENS.includes(item.redirectionParams.redirectionUrl)) {
      // Logger.warn('Cannot navigate to a post-login screen since user is not logged in. Will save this and navigate him post login')
      canNavigate = false
      await Storage.save(config.DEEP_LINKING_CONFIG.deepLinkItemStorageKey, item)
    }
  }
  if (!canNavigate) {
    return
  }
  if (item.redirectionType === REDIRECTION_TYPE.SCREEN && item.redirectionParams.redirectionUrl) {
    if (isTutorialScreen(item)) {
      handleCleverTapEvent(store, source)
    }
    const trimmedRedirectionUrl = item.redirectionParams?.["redirectionUrl"]?.trim()
    const navigationScreen = SCREEN_MAPPING[trimmedRedirectionUrl] || trimmedRedirectionUrl
    navigation.navigate(
      navigationScreen, {
        source,
        inviteCode: item.redirectionParams.inviteCode ? item.redirectionParams.inviteCode : '',
        signUpCode: item.redirectionParams.signUpCode ? item.redirectionParams.signUpCode : '',
        ...item.redirectionParams.extraParams
      }
    )
  } else if (item.redirectionType === REDIRECTION_TYPE.WEBLINK && item.redirectionParams.redirectionUrl) {
    if (item.redirectionParams.browserRedirection && item.redirectionParams.browserRedirection === 'internal') {
      if (item.redirectionParams?.extraParams?.fullBrowser && parseBool(item.redirectionParams?.extraParams?.fullBrowser)) {
        await openFullInternalBrowser(item.redirectionParams.redirectionUrl, (item.redirectionParams?.extraParams?.headerColor ? item.redirectionParams?.extraParams?.headerColor : colors.palette.blue04))
      } else {
        const navigationMethod = navigation.push || navigation.navigate
        navigationMethod(isLoggedIn ? 'BrowserView' : 'GuestBrowserView', {
          source,
          uri: item.redirectionParams.redirectionUrl,
          title: item.redirectionParams.browserHeaderName ? item.redirectionParams.browserHeaderName : 'PokerBaazi',
          showHeader: !((item.redirectionParams.showHeader && item.redirectionParams.showHeader === '0')),
          headerColor: (item.redirectionParams.headerColor ? item.redirectionParams.headerColor : colors.palette.blue04),
          backgroundColor: (item.redirectionParams.backgroundColor ? item.redirectionParams.backgroundColor : colors.palette.white),
          ...item.redirectionParams.extraParams
        })
      }
    } else {
      Linking.openURL(item.redirectionParams.redirectionUrl)
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.DEEPLINK && item.redirectionParams.redirectionUrl) {

    RNBranch.default.openURL(item.redirectionParams.redirectionUrl)

  } else if (item.redirectionType === REDIRECTION_TYPE.DIAL_NUMBER && item.redirectionParams.redirectionUrl) {

    dialPhoneNumber(item.redirectionParams.redirectionUrl)

  } else if (item.redirectionType === REDIRECTION_TYPE.SEND_MAIL && item.redirectionParams.redirectionUrl) {

    Linking.openURL(`mailto:${item.redirectionParams.redirectionUrl}`)

  } else if (item.redirectionType === REDIRECTION_TYPE.MODAL && item.redirectionParams.redirectionUrl) {
    // Can be used to open any modal in the app
    if (item.redirectionParams.redirectionUrl === 'FloatingVideo') {
      const videoUrl = item.redirectionParams.extraParams?.videoUrl
      if (videoUrl) {
        const videoWidth = Number(item.redirectionParams.extraParams?.videoWidth || 200)
        const videoHeight = Number(item.redirectionParams.extraParams?.videoHeight || 300)
        store.AppStateStore.showFloatingVideoPlayer(true, videoUrl, videoWidth, videoHeight)
      }
    } else if (item.redirectionParams.redirectionUrl === 'HomeNavigationModal') {
      store.AppStateStore.setShowAllGamesModal(true)
    } else if (isTutorialScreen(item)) {
      handleCleverTapEvent(store, source)

      if (store.PokerTables.openTables?.length < 1) {
        navigation.navigate('TutorialStartScreen')
      } else {
        Alert.alert(
          translate(`tutorial.alreadyJoined`),
          translate(`tutorial.alreadyActiveTable`),
          [
            { text: translate(`commonMessages.continue`), onPress: () => { } }
          ]
        )
      }
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.GAMELISTING) {
    if (item.redirectionParams.gameType) {
      const replace = LOBBY_LISTING_SCREENS.includes(store.NavigationState.currentRouteName)
      if (item.redirectionParams.gameType === 'SUPERHOLDEM' || (item.redirectionParams.gameType === 'CASH' && parseBool(item.redirectionParams?.extraParams?.superHoldem))) {
        handleLobbyListingNavigation('HomeCashGamesSuperHoldem', { gameListType: GAME_LIST_TYPE.SUPER_HOLDEM, ...item.redirectionParams.extraParams }, navigation, replace)
      } else if (item.redirectionParams.gameType === 'FAST' || (item.redirectionParams.gameType === 'CASH' && parseBool(item.redirectionParams?.extraParams?.flash))) {
        handleLobbyListingNavigation('HomeCashGamesFlash', { gameListType: GAME_LIST_TYPE.ZOOM_GAME, ...item.redirectionParams.extraParams }, navigation, replace)
      } else if (item.redirectionParams.gameType === 'AOF') {
        handleLobbyListingNavigation('HomeCashGamesAof', { gameListType: GAME_LIST_TYPE.All_IN_OR_FOLD, ...item.redirectionParams.extraParams }, navigation, replace)
      } else if (item.redirectionParams.gameType === 'CASH') {
        handleLobbyListingNavigation('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, ...item.redirectionParams.extraParams }, navigation, replace)
      } else if (item.redirectionParams.gameType === 'TOURNAMENT') {
        handleLobbyListingNavigation('HomeTourney', { screen: item.redirectionParams.subGameType, ...item.redirectionParams.extraParams }, navigation, replace)
      } else if (item.redirectionParams.gameType === 'FREEROLL') {
        // Check for Practice Games only (Auto Join logic is for Practice games only)
        if (item?.redirectionParams?.subGameType === 'TAB2') {
          GameLobbyUtils.handlePracticeGamesNavigation(store, navigation)
        } else {
          navigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.freeroll.name, ...item.redirectionParams.extraParams })
        }
      } else if (item.redirectionParams.gameType === 'PRIVATE_GAMES') {
        handleLobbyListingNavigation('HomePrivateGames', item.redirectionParams.extraParams, navigation, replace)
      } else if (item.redirectionParams.gameType === 'SIT_AND_GO') {
        handleLobbyListingNavigation('HomeSitAndGo', item.redirectionParams.extraParams, navigation, replace)
      } else if (item.redirectionParams.gameType === "OFC") {
        navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE, ...item.redirectionParams.extraParams })
      }
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.TOURNAMENT) {
    const tourneyId = item.redirectionParams.tournamentId || item.redirectionParams.extraParams.tournamentId
    const serverId = item.redirectionParams.tournamentServerId || item.redirectionParams.extraParams.tournamentServerId
    const serverUrl = item.redirectionParams.tournamentServerUrl || item.redirectionParams.extraParams.tournamentServerUrl
    const tourneyName = item.redirectionParams.tournamentName || item.redirectionParams.extraParams.tournamentName || 'Tournament'
    if (tourneyId && serverId && serverUrl && tourneyName) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: { tourneyId, serverId, serverUrl, tourneyName },
        ...item.redirectionParams.extraParams
      })
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.HAND_REPLAYER) {
    if (typeof item.redirectionParams.data === 'string') {
      item.redirectionParams.data = JSON.parse(item.redirectionParams.data)
    }
    const handData = Array.isArray(item.redirectionParams.data) ? item.redirectionParams.data[0] : item.redirectionParams.data
    navigation.navigate('PokerTableReplayer', {
      isPokerShotsHandHistory: true,
      gameName: 'ring',
      handData,
    })
  }
}
