import { NavigationContainerRef, NavigationState, PartialState, useNavigation } from '@react-navigation/native'
import { Linking } from 'react-native'
import { GameListType } from '../models/constants'

export const deeplinkNavigate = (navigation, item) => {

  if (item.redirectionType && item.redirectionType === 'screen') {
    navigation.navigate(item.redirectionUrl)
  } else if (item.redirectionType && item.redirectionType === 'browser') {
    if (item.redirectionParams && item.redirectionParams.browserRedirection && item.redirectionParams.browserRedirection === 'internal') {
      navigation.navigate('BrowserView', {
        uri: item.redirectionUrl,
        title: item.name,
      })
    } else {
      Linking.openURL(item.redirectionUrl).then()
    }
  } else if (item.redirectionType && item.redirectionType === 'game-listing') {
    if (item.redirectionParams && item.redirectionParams.gameType) {
      if (item.redirectionParams.gameType === 'CASH') {
        navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame })
      } else if (item.redirectionParams.gameType === 'TOURNAMENT' && item.redirectionParams.subGameType) {
        navigation.navigate('HomeTourney', { 'tab': item.redirectionParams.subGameType })
      } else if (item.redirectionParams.gameType === 'FREEROLL' && item.redirectionParams.subGameType) {
        navigation.navigate('HomePracticeGames', { 'tab': item.redirectionParams.subGameType })
      }
    }
  } else if (item.redirectionType && item.redirectionType === 'tournament-listing') {
    if (item.redirectionParams && item.redirectionParams.tourneyId && item.redirectionParams.serverId && item.redirectionParams.serverUrl && item.redirectionParams.name) {
      navigation.navigate('HomeTourneyDetails', {
        item: {
          tourneyId: item.redirectionParams.tourneyId,
          serverId: item.redirectionParams.serverId,
          serverUrl: item.redirectionParams.serverUrl,
          name: item.redirectionParams.name
        },
      })
    }
  }
}
