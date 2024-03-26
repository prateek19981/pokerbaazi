import React, { useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomFlashList, FilterSearchInput, GenericErrorLottie } from '@components'
import { useStores } from '@models'
import { LOBBY_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { makeStyles } from './entries.styles'
import { EntriesRow } from '../entries-row/entries-row'
import { ITEM_HEIGHT } from '../entries-row/entries-row.styles'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { ListLoader } from '../loader/loader'
import { translate } from '@translate'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

export interface EntriesScreenProps {
  tourney: TourneyType
  openTable: FunctionType
  tourneyDetails: any
  showMainSatelliteNudge?: boolean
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

export const Entries = (props:EntriesScreenProps) => {
  const store = useStores()
  const navigation = useNavigation()

  const { openTable, tourney, tourneyDetails } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    playerEntriesList,
    lateRegAvailable,
    prizeList,
    remainingPlayers,
    status,
    isLoading,
    winnerList,
    entrants = 0,
    reEntries = 0,
    addOnCount = 0,
  } = tourneyDetails || {}

  const contents: ContentObject[] = []

  const totalEntries = Number(entrants) + Number(reEntries) + Number(addOnCount)
  if (totalEntries > 0) {
    const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries, false, true, true, false)

    if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(status)) {
      const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayers, false, true, true, false)
      contents.push({ value: `${remainingPlayersCount}/${totalEntriesFormatted}`, label: 'Remaining Players', image: images.image_games_tournament_players })
    } else {
      contents.push({ value: totalEntriesFormatted, label: 'Total Entries', image: images.image_games_tournament_players })
    }
  }

  const [searchInput, setSearchInput] = useState('')
  const currentUser = playerEntriesList?.find((item: { userId: string }) => Number(item.userId) === Number(store.AuthStore.userId))
  const showPrize = Number(status) === TOURNEY_LIST_STATUS.FINISHED || (!lateRegAvailable && remainingPlayers <= prizeList?.length)

  const playerEntriesFilteredList: PlayerEntriesList = playerEntriesList?.filter((item:PlayerEntries) => (item.userName.toLowerCase()).startsWith(searchInput.toLowerCase())) || []
  const isPlayerEntriesListEmpty = playerEntriesList.length === 0
  const isFilterListAndEmpty = !isPlayerEntriesListEmpty && playerEntriesFilteredList.length === 0
  const isSearchTappedOnce = useRef(false)

  const onSearchFilter = (text:string) => {
    const trimmedText = text.trim()
    setSearchInput(trimmedText)
  }

  const onSearchTapped = () => {
    if (!isSearchTappedOnce.current) {
      isSearchTappedOnce.current = true
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_PLAYER_SEARCH, store.AuthStore, {
        tournamentId: tourney?.tourneyId || '',
        tournamentName: tourney?.tourneyName || '',
      })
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

  const openCareerProfile = (userId: string | number, userName: string) => {
    navigation.navigate('DrawerMyCareer', { userId, userName })
  }

  const renderItem = useCallback(({ item }) => {
    let userPrize = null
    if (showPrize) {
      if (status === TOURNEY_LIST_STATUS.FINISHED) {
        userPrize = winnerList?.find((prize: { rank: any }) => Number(item.rank) === Number(prize.rank))
      } else if (Number(item.status === TOURNEY_LIST_STATUS.ANNOUNCED)) {
        userPrize = prizeList?.find((prize: { rank: any }) => Number(item.rank) === Number(prize.rank))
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

  const emptyFilteredListProps = {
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
                ListHeaderComponent={() => <ListHeader contents={contents} />}
                ListEmptyComponent={() => (
                  <View style={styles.ErrorlottieTopMargin}>
                    <GenericErrorLottie
                      { ...isFilterListAndEmpty ? emptyFilteredListProps : emptyPlayerListProps}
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
}
