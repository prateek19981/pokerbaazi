import { NavigationContainerRef, NavigationState, PartialState, useNavigation } from '@react-navigation/native'
import { Linking } from 'react-native'
import { GameListType } from '../models/constants'
import { Storage } from './storage'
import { Device } from './device'
import { config } from '@config'
import { colors } from '@theme'

// TODO: Remove console logs from this file
export const deeplinkNavigate = async (navigation, item, isLoggedIn = true) => {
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
      item.redirectionParams.redirectionUrl === "GuestRegisterInvite"
    ) {
      // console.warn('Cannot navigate to a pre-login screen since user is logged in')
      canNavigate = false
    }
  } else {
    if (
      item.redirectionType === "SCREEN" &&
      item.redirectionParams.redirectionUrl !== "GuestRegisterInvite"
    ) {
      // console.warn('Cannot navigate to a post-login screen since user is not logged in. Will save this and navigate him post login')
      canNavigate = false
      await Storage.save(config.DEEPLINKING_CONFIG.deepLinkItemStorageKey, item, Device.isRelease)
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
      navigation.push('BrowserView', {
        uri: item.redirectionParams.redirectionUrl,
        title: item.redirectionParams.browserHeaderName ? item.redirectionParams.browserHeaderName : 'PokerBaazi',
        showHeader: !((item.redirectionParams.showHeader && item.redirectionParams.showHeader === '0')),
        headerColor: (item.redirectionParams.headerColor ? item.redirectionParams.headerColor : colors.palette.blue04),
      })
    } else {
      Linking.openURL(item.redirectionParams.redirectionUrl).then()
    }
  } else if (item.redirectionType === "GAMELISTING") {
    if (item.redirectionParams.gameType) {
      if (item.redirectionParams.gameType === "CASH") {
        navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame })
      } else if (item.redirectionParams.gameType === "TOURNAMENT" && item.redirectionParams.subGameType) {
        navigation.navigate('HomeTourney', { 'tab': item.redirectionParams.subGameType })
      } else if (item.redirectionParams.gameType === "FREEROLL" && item.redirectionParams.subGameType) {
        navigation.navigate('HomePracticeGames', { 'tab': item.redirectionParams.subGameType })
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
      })
    }
  }
}
