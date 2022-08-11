import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, GenericErrorLottie, ScreenHeader, TinyCarousel } from '@components'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { images, parseBool } from '@utils'

import { GameList } from './components/game-list/game-list'
import { makeStyles } from './home-all-in-or-fold.styles'
import { GAME_LIST_TYPE, LOBBY_ID } from '@constants'
import { FilterButtons } from './components/filter-buttons/filter-buttons'

export interface HomeAllInOrFoldProps {
  route: any
}

export const HomeAllInOrFold:FunctionComponent<HomeAllInOrFoldProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isLoading, isFailed, filterDetails, filteredList } = store.HomeAllInOrFoldListStore
  const allinOrFoldListBanners = store?.AppConfigStore?.allinOrFoldList
  const { route } = props

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)
  const applyFilters = parseBool(route?.params?.applyFilters || false)

  const applyInitialFilters = () => {
    if (applyFilters) {
      const filters = {}
      Object.keys(route?.params).forEach(key => {
        filters[key] = parseBool(route?.params[key])
      })
      filterDetails.applyFilter(filters)
    }
  }

  useEffect(() => {
    if (applyFilters) {
      applyInitialFilters()
    }
  }, [applyFilters])

  const fetchData = useRef(async () => {
    await store.HomeAllInOrFoldListStore.fetch(GAME_LIST_TYPE.All_IN_OR_FOLD)
  }).current

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }).current

  const onPress = async (item) => {
    await store.PokerTables.joinGameRequest(item.roomName, item.serverAddress, item.configId, null, 'Allinfold')
    // await store.AuthStore.joinMainLobby()
    // navigation.navigate('SwitchTabs', {
    //   screen: 'PokerTableMain',
    //   params: {
    //     openTableIds: [item && {
    //       id: item.roomName,
    //       roomId: item.roomName,
    //       serverAddress: item.serverAddress,
    //       lobbyId: LOBBY_ID.ALL_IN_OR_FOLD,
    //       gameId: item.miniGameTypeId,
    //       uniquePlayerId: item.tableId,
    //       zoomConfigId: item.configId,
    //       startingPlayerChips: 0,
    //       newGameEngine: true,
    //       numberOfSeats: 4,
    //       isSitOutDummyTable: false,
    //       isDummy: false
    //     }],
    //     disableAnimation: true,
    //   }
    // })
  }

  const onBackButtonPress = async () => {
    navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
    navigation.navigate('LobbyNavigator')
  }

  useEffect(() => {
    if (store.PokerTables.isFocused && route?.params?.from !== 'PokerTable') {
      InteractionManager.runAfterInteractions(() => {
        // For preventing crash when opening table using active badge in android
        // setTimeout(() => {
        //   const popAction = StackActions.pop(1)
        //   navigation.dispatch(popAction)
        // }, 200)
      })
    } else {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    InteractionManager.runAfterInteractions(async () => {
      await fetchData()
      setFetchingData(false)
    })

    return () => {
      store.HomeAllInOrFoldListStore.clearList()
    }
  }, [])

  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        <ScreenHeader title={'All-in or Fold'} showTitleDropDown onBackButtonPress={onBackButtonPress} />
        <FilterButtons filterDetails={filterDetails} />
        {allinOrFoldListBanners && (
          <TinyCarousel tournamentBanners={allinOrFoldListBanners} from={GAME_LIST_TYPE.All_IN_OR_FOLD} />
        )}

        <View style={styles.ListContainer}>
          {isFailed ? (
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noInternetAvailable`)}
              actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
              lottieSource={images['image_no_internet']}
              isLottie={false}
              isImage={true}
              onPress={fetchData}
            />
          ) : (
            <GameList
              isLoading={isFetchingData || isLoading}
              isRefreshing={isRefreshing}
              list={filteredList}
              onRefresh={onRefresh}
              onItemPress={onPress}
              showEmptyFooter={false}
              openTablesConfigIds={store.PokerTables.openTablesConfigIds}
            />
          )}
        </View>
      </CustomImageBackground>
    </View>
  )
})
