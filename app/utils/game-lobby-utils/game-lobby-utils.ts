import { COIN_TYPE, GAME_LIST_TYPE, GameVariants, LOBBY_ID } from '@constants'
import { Alert } from 'react-native'
import { translate } from '@translate'
import { CommonActions, StackActions } from '@react-navigation/native'
import { PLOTLINE_EVENTS, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent } from '../track-events'

export const GameLobbyUtils = {

  showAlert: (navigation, store) => {
    Alert.alert(translate(`commonMessages.maximumTableOpened`), translate(`commonMessages.3TablesAllowed`), [
      {
        text: translate(`commonMessages.gotoMyTables`),
        onPress: () => {
          navigation.navigate('PokerTableMain', {
            openTableIds: null,
            disableAnimation: true,
          })
          if (store.NavigationState.currentRouteName !== 'Home') {
            navigation.dispatch(StackActions.popToTop())
          }
        },
      },
      { text: translate(`commonMessages.continue`), onPress: () => {} },
    ])
  },

  handleJoinGame: (item, store, navigation, buyInModalRef) => {
    if (!store.PokerTables.canJoinTables) {
      return GameLobbyUtils.showAlert(navigation, store)
    }
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME) {
      store.PokerTables.setZoomLobby(item.roomName, item.serverAddress)
    }
    buyInModalRef?.current?.show(item)
    trackPlotlineEvent(PLOTLINE_EVENTS.BUYIN_MODAL_SHOWN, {
      list_type: item.listType,
      game_type: GameVariants[item.gameId],
      big_blind: item.bigBlind,
      room_id: item.roomName
    })
  },

  onCashItemPress: (item, navigation, store, buyInModalRef, aofModalRef, gameListType, from = '') => {

    let eventName: string
    switch (gameListType) {
      case GAME_LIST_TYPE.CASH_GAME:
      case GAME_LIST_TYPE.RECENTLY_PLAYED:
        if (item.coinType === COIN_TYPE.CASH || item.coinTypeId === COIN_TYPE.CASH) {
          eventName = TRACK_EVENTS.CASH_STAKE_SELECTED
        } else {
          eventName = TRACK_EVENTS.CASH_LISTING_PRACTICE_STAKE_SELECTED
        }
        break
      case GAME_LIST_TYPE.All_IN_OR_FOLD:
        eventName = TRACK_EVENTS.AOF_STAKE_SELECTED
        break
      case GAME_LIST_TYPE.SUPER_HOLDEM:
        eventName = TRACK_EVENTS.SUPER_HOLDEM_STAKE_SELECTED
        break
      case GAME_LIST_TYPE.ZOOM_GAME:
        eventName = TRACK_EVENTS.FAST_STAKE_SELECTED
        break
      case GAME_LIST_TYPE.PRACTICE_GAME:
        eventName = TRACK_EVENTS.PRACTICE_STAKE_SELECTED
        break
      default:
        eventName = TRACK_EVENTS.CASH_STAKE_SELECTED
    }

    if (gameListType === GAME_LIST_TYPE.RECENTLY_PLAYED) {
      trackCustomEventFirebase(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, store.AuthStore, {
        ...item,
        from
      })
      trackEventCleverTap(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, store.AuthStore, {
        ...item,
        from
      })

    }

    trackCustomEventFirebase(eventName, store.AuthStore, { ...item })
    if (item.newGameEngine) {
      if (item.tableSize > 8) {
        Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
        return
      }
      if (item.lobbyId === LOBBY_ID.RING_GAME && !item.isAutoJoinEnabled) {
        navigation.navigate('HomeCashGamesItemModal', { item, buyInModalRef, aofModalRef })
      } else if ([LOBBY_ID.ZOOM_GAME, LOBBY_ID.RING_GAME].includes(item.lobbyId)) {
        GameLobbyUtils.handleJoinGame(item, store, navigation, buyInModalRef)
      } else if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        aofModalRef?.current?.show(item)
      }
    } else {
      navigation.navigate('HomeCashGamesItemModal', { item, buyInModalRef, aofModalRef })
    }
  },

  onCashItemLongPress: (item, navigation, store, buyInModalRef, aofModalRef, gameListType, from = '') => {
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME || (item.lobbyId === LOBBY_ID.RING_GAME && item.newGameEngine && !item.isAutoJoinEnabled)) {
      GameLobbyUtils.handleJoinGame(item, store, navigation, buyInModalRef)
    } else {
      navigation.navigate('HomeCashGamesItemModal', { item, buyInModalRef, aofModalRef })
    }
  },

  fetchCashListing: async (isRefreshing = false, store, gameListType) => {
    try {
      // !isRefreshing && store.HomeCashGamesGroupsStore.clearList()
      await store.HomeCashGamesGroupsStore.fetch(gameListType)
    } catch (err) {
      console.log('fetchCashListing', err)
    }
  },

  onBackButtonPress: (goBackRoute, goBackRouteParams, navigation) => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.setParams({ goBackRoute: null, goBackRouteParams: null } as never)
    } else {
      navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
      navigation.navigate('LobbyNavigator')
    }
    return true
  },

}
