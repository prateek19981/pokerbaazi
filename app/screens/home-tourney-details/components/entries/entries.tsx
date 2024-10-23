import { getImage } from '@assets'
import { observer } from 'mobx-react-lite'
import React, { FC, useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomFastText, CustomFlashList, CustomTouchableOpacity, FilterSearchInput, GenericErrorLottie, Switch } from '@components'
import { useStores } from '@models'
import { LOBBY_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { TourneyDetailsType } from '../../../../models/home-tourney/tourney-details'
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
  tourneyDetails: TourneyDetailsType
  showMainSatelliteNudge?: boolean
}

export interface PlayerEntries{
  bountyAmount: number
  rank: number
  status: number
  userId: number
  userName: string
  walletAmount: number
}
type PlayerEntriesList = PlayerEntries[] | []

export const Entries: FC<EntriesScreenProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { openTable, tourney, tourneyDetails } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    playerEntriesList,
    lateRegAvailable,
    prizeAmount,
    prizeList,
    remainingPlayers,
    status,
    isLoading,
    winnerList,
    entrants = 0,
    reEntries = 0,
    addOnCount = 0,
    currentLevel,
    startingStake = 0
  } = tourneyDetails || {}

  const contents: ContentObject[] = []

  let bigBlind = currentLevel ? Number(currentLevel.split('/')[1]) : 0
  if (status === TOURNEY_LIST_STATUS.REGISTERING) {
    bigBlind = Number(tourneyDetails?.stakeDetails?.length ? tourneyDetails.stakeDetails[0]?.bigBlind || 0 : 0)
  }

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

  const totalPrizeAmount = convertNumberToCommasKLC(prizeAmount, true, false, true, false)
  contents.push({ value: totalPrizeAmount, label: 'Prize Pool', image: images.image_games_tournament_prize })

  if (prizeList?.length) {
    const paidPlacesCount = convertNumberToCommasKLC(prizeList.length, false, true, true, false)
    contents.push({ value: paidPlacesCount, label: 'Places Paid', image: getImage('coins_two_without_background') })
  }

  const [searchInput, setSearchInput] = useState('')
  const currentUser = playerEntriesList?.find((item: { userId: string }) => Number(item.userId) === Number(store.AuthStore.userId))
  const showPrize = Number(status) === TOURNEY_LIST_STATUS.FINISHED || (!lateRegAvailable && remainingPlayers <= prizeList?.length)

  const playerEntriesFilteredList: PlayerEntriesList = playerEntriesList?.filter((item: PlayerEntries) => (item.userName.toLowerCase()).startsWith(searchInput.toLowerCase())) || []
  const isPlayerEntriesListEmpty = playerEntriesList?.length === 0
  const isFilterListAndEmpty = !isPlayerEntriesListEmpty && playerEntriesFilteredList.length === 0
  const isSearchTappedOnce = useRef(false)

  const onSearchFilter = (text: string) => {
    const trimmedText = text.trim()
    setSearchInput(trimmedText)
  }

  const onSearchTapped = () => {
    if (!isSearchTappedOnce.current) {
      isSearchTappedOnce.current = true
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_PLAYER_SEARCH, store.AuthStore, {
        tournamentId: tourney?.tourneyId || '',
        tournamentName: tourney?.tourneyName || ''
      })
    }
    return false
  }

  const SearchFilter = useMemo(() => {
    if (tourney?.lobbyId === LOBBY_TYPE.SNG || isPlayerEntriesListEmpty) return null
    return (
      <View testID={'tournament-player-search'} >
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={translate('tourney.searchPlaceholderEntries')} eventOnSearchTap={onSearchTapped} />
      </View>
    )
  }, [isDark, isPlayerEntriesListEmpty])

  const openCareerProfile = (userId: string | number, userName: string): void => {
    navigation.navigate('DrawerMyCareer', { userId, userName, from: 'HomeTourneyEntries' })
  }

  const renderItem = useCallback(({ item }) => {
    let userPrize = null
    if (showPrize) {
      if (status === TOURNEY_LIST_STATUS.FINISHED) {
        userPrize = winnerList?.find((prize: { rank: number }) => Number(item.rank) === Number(prize.rank))
      } else if (Number(item.status === TOURNEY_LIST_STATUS.ANNOUNCED)) {
        userPrize = prizeList?.find((prize: { rank: number }) => Number(item.rank) === Number(prize.rank))
      }
    }
    const isBusted = tourney.isNGE ? item.walletAmount === 0 : item.status === 0 && item.walletAmount === 0
    const showTableIcon = !userPrize && !isBusted && [TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED].includes(status)
    const isFadeOut = showTableIcon ? false : status !== TOURNEY_LIST_STATUS.FINISHED

    if ((status === TOURNEY_LIST_STATUS.REGISTERING || status === TOURNEY_LIST_STATUS.LATE_REG) && !(item.walletAmount > 0) && !isBusted) {
      item.walletAmount = startingStake || 0
    }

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
        bigBlind={bigBlind}
        showInBB={store.PokerTables.isStackInBBTourney}
      />
    )
  }, [currentUser, showPrize, status, prizeList, bigBlind, store.PokerTables.isStackInBBTourney])

  const RenderFooter = useCallback(() => renderItem({ item: { ...currentUser, isFooter: true } }), [currentUser])

  const emptyFilteredListProps = {
    detail: 'No player found',
    lottieSource: images.image_no_user,
    style: styles.NoPlayerImageStyle
  }

  const emptyPlayerListProps = {
    detail: 'No participants yet',
    lottieSource: images.image_no_results
  }

  const onBBToggle = useRef(() => {
    store.PokerTables.toggleStackInBB(true)
  }).current

  const HeaderComponent = useMemo(() => (
    <>
      <ListHeader contents={contents} />
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderFirstItemOfRow}>
          <CustomFastText style={styles.TextCaption}>Rank</CustomFastText>
        </View>

        <View style={styles.HeaderSecondItemOfRow}>
          <CustomFastText style={styles.TextCaption}>Username</CustomFastText>
        </View>

        {status === TOURNEY_LIST_STATUS.FINISHED
          ? (
            <View style={styles.HeaderThirdItemOfRowFinished}>
              <CustomFastText style={styles.TextCaption}>Prize</CustomFastText>
            </View>
          )
          : (
            <CustomTouchableOpacity style={styles.HeaderThirdItemOfRow} onPress={onBBToggle}>
              <CustomFastText style={styles.TextCaption}>Stack in BB</CustomFastText>
              <Switch disabled={true} value={store.PokerTables.isStackInBBTourney} style={styles.SwitchStyle} />
            </CustomTouchableOpacity>
          )}
      </View>
    </>
  ), [contents, store.PokerTables.isStackInBBTourney, status])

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
              ListHeaderComponent={HeaderComponent as any}
              ListEmptyComponent={() => (
                <View style={styles.ErrorlottieTopMargin}>
                  <GenericErrorLottie
                    { ...isFilterListAndEmpty ? emptyFilteredListProps : emptyPlayerListProps}
                    actionText={''}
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
