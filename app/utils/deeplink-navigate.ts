import { Alert, Linking } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { parseBool } from '@baazi-games/js-common-utils'

import { config } from '@config'
import { colors } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
import { ChatBot } from '../services/haptik-chatbot'

import { Storage } from './storage'
import { openFullInternalBrowser } from './in-app-browser'
import { TRACK_EVENTS, trackCustomEvent, trackEventCleverTap } from './track-events'

const isAlert = (item) => {
  if (
    !!parseBool(item?.redirectionParams?.extraParams?.showAlert || false) &&
    item?.redirectionParams?.extraParams?.alertText
  ) {
    Alert.alert("", item?.redirectionParams?.extraParams?.alertText)
    return true
  }
  return false
}

export const deeplinkNavigate = async (navigation, item, store, source = '') => {
  const isLoggedIn = store.AuthStore.isLoggedIn

  if (isAlert(item)) {
    return
  }

  if ([item.redirectionType, item.redirectionParams?.redirectionUrl].includes('CHAT_BOT')) {
    const { personalInformation } = store.UserStore
    const { uuid, username, mobile, email } = personalInformation
    const { chatBotConfig } = store.AppStaticConfigStore

    if (chatBotConfig?.haptikEnabled) {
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

  if (item.redirectionType && item.redirectionType === "EXIT") {
    navigation.goBack()
    return
  }

  if (!item.redirectionType || !item.redirectionParams || !navigation) {
    return
  }

  let canNavigate = true
  if (isLoggedIn) {
    if (
      item.redirectionParams.redirectionUrl &&
      item.redirectionParams.redirectionUrl === "GuestLoginMobileNumber"
    ) {
      // Logger.warn('Cannot navigate to a pre-login screen since user is logged in')
      canNavigate = false
    }
  } else {
    if (
      item.redirectionType === "SCREEN" &&
      item.redirectionParams.redirectionUrl !== "GuestLoginMobileNumber"
    ) {
      // Logger.warn('Cannot navigate to a post-login screen since user is not logged in. Will save this and navigate him post login')
      canNavigate = false
      await Storage.save(config.DEEP_LINKING_CONFIG.deepLinkItemStorageKey, item, Device.isRelease)
    }
  }
  if (!canNavigate) {
    return
  }
  if (item.redirectionType === "SCREEN" && item.redirectionParams.redirectionUrl) {
    navigation.navigate(
      item.redirectionParams.redirectionUrl.trim(), {
        inviteCode: item.redirectionParams.inviteCode ? item.redirectionParams.inviteCode : '',
        signUpCode: item.redirectionParams.signUpCode ? item.redirectionParams.signUpCode : '',
        ...item.redirectionParams.extraParams
      }
    )
  } else if (item.redirectionType === "WEBLINK" && item.redirectionParams.redirectionUrl) {
    if (item.redirectionParams.browserRedirection && item.redirectionParams.browserRedirection === "internal") {
      if (item.redirectionParams?.extraParams?.fullBrowser && parseBool(item.redirectionParams?.extraParams?.fullBrowser)) {
        await openFullInternalBrowser(item.redirectionParams.redirectionUrl, (item.redirectionParams?.extraParams?.headerColor ? item.redirectionParams?.extraParams?.headerColor : colors.palette.blue04))
      } else {
        navigation.push('BrowserView', {
          uri: item.redirectionParams.redirectionUrl,
          title: item.redirectionParams.browserHeaderName ? item.redirectionParams.browserHeaderName : 'PokerBaazi',
          showHeader: !((item.redirectionParams.showHeader && item.redirectionParams.showHeader === '0')),
          headerColor: (item.redirectionParams.headerColor ? item.redirectionParams.headerColor : colors.palette.blue04),
          ...item.redirectionParams.extraParams
        })
      }
    } else {
      Linking.openURL(item.redirectionParams.redirectionUrl).then()
    }
  } else if (item.redirectionType === "MODAL" && item.redirectionParams.redirectionUrl) {

    if (item.redirectionParams.redirectionUrl === 'HOW_TO_PLAY_POKER') {
      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_POKER_STARTED, store.AuthStore, { source })
      trackCustomEvent(TRACK_EVENTS.HOW_TO_PLAY_POKER_STARTED, store.AuthStore, { source })
      store.AppStateStore.setShowHowToPlayPokerModal(true)
    }

  } else if (item.redirectionType === "GAMELISTING") {
    if (item.redirectionParams.gameType) {
      if (item.redirectionParams.gameType === "CASH") {
        navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, ...item.redirectionParams.extraParams })
      } else if (item.redirectionParams.gameType === "TOURNAMENT") {
        navigation.navigate('HomeTourney', { 'tab': item.redirectionParams.subGameType, ...item.redirectionParams.extraParams })
      } else if (item.redirectionParams.gameType === "FREEROLL") {
        navigation.navigate('HomePracticeGames', { 'tab': item.redirectionParams.subGameType, ...item.redirectionParams.extraParams })
      } else if (item.redirectionParams.gameType === "PRIVATE_GAMES") {
        navigation.navigate('HomePrivateGames', item.redirectionParams.extraParams)
      } else if (item.redirectionParams.gameType === "SIT_AND_GO") {
        navigation.navigate('HomeSitAndGo', item.redirectionParams.extraParams)
      }
    }
  } else if (item.redirectionType === "TOURNAMENT") {
    if (item.redirectionParams.tournamentId && item.redirectionParams.tournamentServerId && item.redirectionParams.tournamentServerUrl) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          tourneyId: item.redirectionParams.tournamentId,
          serverId: item.redirectionParams.tournamentServerId,
          serverUrl: item.redirectionParams.tournamentServerUrl,
          tourneyName: item.redirectionParams.tournamentName ? item.redirectionParams.tournamentName : 'Tournament'
        },
        ...item.redirectionParams.extraParams
      })
    }
  }
}
