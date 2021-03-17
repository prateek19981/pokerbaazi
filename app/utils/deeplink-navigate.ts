import { NavigationContainerRef, NavigationState, PartialState, useNavigation } from '@react-navigation/native'
import { Linking } from 'react-native'
import { GameListType } from '../models/constants'

// TODO: Remove console logs from this file
export const deeplinkNavigate = (navigation, item) => {
  console.log('deeplinkNavigate item:', item)
  if (!item.redirectionType || !item.redirectionParams || !navigation) {
    return
  }
  if (item.redirectionType === "SCREEN" && item.redirectionParams.redirectionUrl) {
    const signUpCode = item.redirectionParams.signUpCode ? item.redirectionParams.signUpCode : ''
    const inviteCode = item.redirectionParams.inviteCode ? item.redirectionParams.inviteCode : ''
    navigation.navigate(item.redirectionParams.redirectionUrl, { signUpCode: signUpCode, inviteCode: inviteCode })
  } else if (item.redirectionType === "WEBLINK" && item.redirectionParams.redirectionUrl) {
    if (item.redirectionParams.browserRedirection && item.redirectionParams.browserRedirection === "internal") {
      navigation.navigate('BrowserView', {
        uri: item.redirectionParams.redirectionUrl,
        title: item.redirectionParams.browserHeaderName ? item.redirectionParams.browserHeaderName : 'PokerBaazi',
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
        item: {
          tourneyId: item.redirectionParams.tournamentId,
          serverId: item.redirectionParams.tournamentServerId,
          serverUrl: item.redirectionParams.tournamentServerUrl,
          name: item.redirectionParams.tournamentName ? item.redirectionParams.tournamentName : 'Tournament'
        },
      })
    }
  }
}
