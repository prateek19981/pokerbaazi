import { Alert, Linking } from 'react-native'
import { parseBool } from '@baazi-games/js-common-utils'

import { GAME_LIST_TYPE, FREEROLL_PRACTICE_TABS } from '@constants'
import { config } from '@config'
import { colors } from '@theme'
import { RNBranch, ChatBot } from '@services'

import { Storage } from '@baazi-games/rn-utils-storage'
import { openFullInternalBrowser } from './in-app-browser'
import { dialPhoneNumber } from './phone-number'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTap } from './track-events'

const GUEST_SCREENS = ['GuestLoginMobileNumber', 'GuestLoginCredentials', 'GuestRegisterInvite']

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
  EXIT: 'EXIT',
}

const isAlert = (item) => {
  if (
    !!parseBool(item?.redirectionParams?.extraParams?.showAlert || false) &&
    item?.redirectionParams?.extraParams?.alertText
  ) {
    Alert.alert('', item?.redirectionParams?.extraParams?.alertText)
    return true
  }
  return false
}

const isTutorialScreen = (item) => {
  return item.redirectionParams?.redirectionUrl === 'InteractiveTutorial' || item.redirectionParams?.redirectionUrl === 'TutorialStartScreen'
}

const handleCleverTapEvent = (store: any, source: string) => {
  trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_BANNER_CLICKED, store.AuthStore, { source, screenName: store.NavigationState?.currentRouteName })
}

export const deeplinkNavigate = async (navigation, item, store, source = '') => {
  const isLoggedIn = store.AuthStore.isLoggedIn

  if (isAlert(item)) {
    return
  }

  if ([item.redirectionType, item.redirectionParams?.redirectionUrl].includes(REDIRECTION_TYPE.CHAT_BOT)) {
    const { personalInformation } = store.UserStore
    const { uuid, username, mobile, email } = personalInformation
    const { supportConfig } = store.AppStaticConfigStore

    if (supportConfig?.haptikEnabled) {
      ChatBot.startChat(uuid, username, mobile, email)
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
    navigation.navigate(
      item.redirectionParams.redirectionUrl.trim(), {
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
    if (item.redirectionParams.redirectionUrl === 'PokerShuffledModal') {
      const showGeneric = parseBool(item.redirectionParams.extraParams?.showGeneric)
      store.PokerShuffledStore.setShuffleModalVisible(true, showGeneric)
    } else if (item.redirectionParams.redirectionUrl === 'FloatingVideo') {
      const videoUrl = item.redirectionParams.extraParams?.videoUrl
      if (videoUrl) {
        const videoWidth = Number(item.redirectionParams.extraParams?.videoWidth || 200)
        const videoHeight = Number(item.redirectionParams.extraParams?.videoHeight || 300)
        store.AppStateStore.showFloatingVideoPlayer(true, videoUrl, videoWidth, videoHeight)
      }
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
      if (item.redirectionParams.gameType === 'CASH') {
        navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, ...item.redirectionParams.extraParams })
      } else if (item.redirectionParams.gameType === 'TOURNAMENT') {
        navigation.navigate('HomeTourney', { screen: item.redirectionParams.subGameType, ...item.redirectionParams.extraParams })
      } else if (item.redirectionParams.gameType === 'FREEROLL') {
        navigation.navigate('HomePracticeGames', { screen: item?.redirectionParams?.subGameType === 'TAB2' ? FREEROLL_PRACTICE_TABS.practice.name : FREEROLL_PRACTICE_TABS.freeroll.name, ...item.redirectionParams.extraParams })
      } else if (item.redirectionParams.gameType === 'PRIVATE_GAMES') {
        navigation.navigate('HomePrivateGames', item.redirectionParams.extraParams)
      } else if (item.redirectionParams.gameType === 'SIT_AND_GO') {
        navigation.navigate('HomeSitAndGo', item.redirectionParams.extraParams)
      } else if (item.redirectionParams.gameType === 'AOF') {
        navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.All_IN_OR_FOLD, ...item.redirectionParams.extraParams })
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
  }
}
