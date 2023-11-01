import React, { useCallback, useMemo, useState } from 'react'
import { Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, GenericErrorLottie, FilterSearchInput } from '@components'
import { useStores } from '@models'
import { GameVariants, LOBBY_TYPE, TOURNEY_LIST_STATUS, TourneyType } from '@constants'
import { useTheme } from '@theme'
import { makeStyles } from './entries.styles'
import { translate } from '@translate'
import { EntriesRow } from '../entries-row/entries-row'
import { ITEM_HEIGHT } from '../entries-row/entries-row.styles'
import { TRACK_EVENTS, images, trackEventCleverTap } from '@utils'
import { ListLoader } from '../loader/loader'
import { StackActions } from '@react-navigation/native'

export interface EntriesScreenProps {
  tourney: TourneyType
}

export interface ITournamentUsers {
  avatarNumber: string
  blind: number
  city: string
  externalWallet: number
  playerStatus: number
  state: string
  tableIndex: number
  tournamentId: number
  userId: number
  userName: string
  walletAmount: number
}

export interface PlayerEntries{
  bountyAmount: number,
  rank: number,
  status: number,
  userId: number,
  userName: string,
  walletAmount: number
}
type PlayerEntriesList = PlayerEntries[] | []

export const Entries: React.FunctionComponent<EntriesScreenProps> = observer((props: EntriesScreenProps) => {
  const store = useStores()
  const navigation = useNavigation()
  const { tourney } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { playerEntriesList, lateRegAvailable, prizeList, remainingPlayers, status, isLoading, winnerList } = store.HomeTourneysDetails
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const [searchInput, setSearchInput] = useState('')
  const currentUser = playerEntriesList?.find(item => Number(item.userId) === Number(store.AuthStore.userId))
  const showPrize = Number(status) === TOURNEY_LIST_STATUS.FINISHED || (!lateRegAvailable && remainingPlayers <= prizeList?.length)
  const playerEntriesFilteredList: PlayerEntriesList = playerEntriesList.filter((item:PlayerEntries) => (item.userName.toLowerCase()).startsWith(searchInput.toLowerCase()))
  const isPlayerEntriesListEmpty = playerEntriesList.length === 0
  const isFilterListAndEmpty = !isPlayerEntriesListEmpty && playerEntriesFilteredList.length === 0
  let isSearchTappedOnce = false

  const onSearchFilter = (text:string) => {
    const trimmedText = text.trim()
    setSearchInput(trimmedText)
  }

  const onSearchTapped = () => {
    if (!isSearchTappedOnce) {
      isSearchTappedOnce = true
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_PLAYER_SEARCH, store.AuthStore, {
        tournamentId: tourney?.tourneyId || '',
        tournamentName: tourney?.tourneyName || '',
      }, true, false)
    }
    return false
  }

  const SearchFilter = useMemo(() => {
    if (tourney?.lobbyId === LOBBY_TYPE.SNG || isPlayerEntriesListEmpty) return null
    return (
      <View testID={'tournament-player-search'} >
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={translate(`tourney.searchPlaceholderEntries`)} eventOnSearchTap={onSearchTapped} />
      </View>
    )
  }, [isDark, isPlayerEntriesListEmpty])

  const navigateToTableNavigator = (item?) => {
    navigation.navigate('PokerTableMain', {
      openTableIds: [item && {
        id: item.id,
        roomId: item.roomId,
        serverId: item.serverId,
        tourneyId: item.tourneyId,
        gameType: item.gameId,
        lobbyId: item.lobbyId,
        serverUrl: item.serverUrl,
        gameId: item.gameId,
        gameTitle: item.gameId ? GameVariants[item.gameId].toUpperCase() : '',
        numberOfSeats: item.numberOfSeats,
      }],
      disableAnimation: true
    })
    navigation.dispatch(StackActions.popToTop())
  }

  const openTable = useCallback(async (userId) => {
    const tableList = store.HomeTourneysDetails.tableList
    const userTableInfo = tableList.find((tableInfo) =>
      tableInfo.tournamentUsers.find((userInfo: ITournamentUsers) => Number(userInfo.userId) === Number(userId)),
    )

    if (userTableInfo) {
      const tableInfo = await store.HomeTourneysDetails.observeTable(userTableInfo.tableId, store.AuthStore.userNickname)
      const isOpenTable = openTablesRoomIds.includes(tableInfo.roomId)

      if (tableInfo && (store.PokerTables.canJoinTables || isOpenTable)) {
        navigateToTableNavigator(tableInfo)
      } else {
        Alert.alert(
          translate('commonMessages.maximumTableOpened'),
          translate('commonMessages.3TablesAllowed'),
          [
            { text: translate('commonMessages.gotoMyTables'), onPress: () => { navigateToTableNavigator() } },
            { text: translate('commonMessages.continue'), onPress: () => { } },
          ],
        )
      }
    }

  }, [tourney.tourneyId])

  const openCareerProfile = (userId, userName) => {
    navigation.navigate('DrawerMyCareer', { userId, userName })
  }

  const renderItem = useCallback(({ item }) => {
    let userPrize = null
    if (showPrize) {
      if (status === TOURNEY_LIST_STATUS.FINISHED) {
        userPrize = winnerList?.find(prize => Number(item.rank) === Number(prize.rank))
      } else if (Number(item.status === TOURNEY_LIST_STATUS.ANNOUNCED)) {
        userPrize = prizeList?.find(prize => Number(item.rank) === Number(prize.rank))
      }
    }
    const isBusted = item.status === 0 && item.walletAmount === 0
    const showTableIcon = !userPrize && !isBusted && [TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED].includes(status)
    const isFadeOut = showTableIcon ? false : status !== TOURNEY_LIST_STATUS.FINISHED

    return (
      <EntriesRow
        userPrize={userPrize}
        isCurrentUser={item.isFooter && Number(item.userId) === Number(currentUser?.userId)}
        item={item}
        openTable={openTable}
        openCareerProfile={openCareerProfile}
        showTableIcon={showTableIcon}
        isBusted={isBusted}
        isFadeOut={isFadeOut}
      />
    )
  }, [currentUser, showPrize, status, prizeList])

  const RenderFooter = useCallback(() => {
    return renderItem({ item: { ...currentUser, isFooter: true } })
  }, [currentUser])

  const emptyfilteredListProps = {
    detail: 'No player found',
    lottieSource: images['image_no_user'],
    style: styles.NoPlayerImageStyle
  }

  const emptyPlayerListProps = {
    detail: 'No participants yet',
    lottieSource: images['image_no_results'],
  }

  return (
    <View style={styles.Container}>
      {
        isLoading
          ? <ListLoader />
          : <>
              {SearchFilter}
              <CustomFlashList
                keyboardShouldPersistTaps = {'handled'}
                data={playerEntriesFilteredList}
                renderItem={renderItem}
                estimatedItemSize={ITEM_HEIGHT}
                ListEmptyComponent={() => (
                  <View style={styles.ErrorlottieTopMargin}>
                    <GenericErrorLottie
                      { ...isFilterListAndEmpty ? emptyfilteredListProps : emptyPlayerListProps}
                      actionText={''}
                      onPress={null}
                      isLottie={false}
                      isImage={true}
                      />
                    </View>
                )}
                contentContainerStyle={styles.FlatListContentContainer}
              />
              {currentUser ? <RenderFooter /> : null}
            </>
      }
    </View>
  )
})
