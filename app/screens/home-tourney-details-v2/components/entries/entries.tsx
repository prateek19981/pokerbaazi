import { getImage } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IBlindStructureData,
  IDynamicLobbyData,
  IPrizeListData,
  IRankListData,
  ITourneyDetails,
  IWinnerListData
} from '@baazi-games/connector-services'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import { CustomFastText, CustomFlashList, CustomTouchableOpacity, FilterSearchInput, GenericErrorLottie, Switch } from '@components'
import { LOBBY_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { EntriesRow } from '../entries-row/entries-row'
import { ITEM_HEIGHT } from '../entries-row/entries-row.styles'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { makeStyles } from './entries.styles'

export interface EntriesScreenProps {
  tourney: TourneyType
  openTable: (roomId?: string) => void
  tourneyDetails: TTourneyDetailsV2Type
  showMainSatelliteNudge?: boolean
}

export const Entries: FC<EntriesScreenProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { openTable, tourney, tourneyDetails } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const stakeDetails: IBlindStructureData[] = useMemo(() => (tourneyDetails?.stakeDetails || []) as IBlindStructureData[], [tourneyDetails?.stakeDetails])

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const {
    tournamentStatus = 0,
    currentBlindLevel = DEFAULT_BLIND_LEVEL,
    isLateRegistrationActive,
    uniquePlayerCount = 0,
    reentryRebuyCount = 0,
    remainingPlayerCount = 0,
    totalPrizePool = 0
  } = dynamicLobbyData

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { startingStack = 0 } = tournamentDetails

  const playerEntriesList: IRankListData[] = tourneyDetails?.playerEntriesList?.length
    ? (tourneyDetails.playerEntriesList as IRankListData[])
    : ([] as IRankListData[])

  const prizeList: IPrizeListData[] = tourneyDetails?.prizeList?.length
    ? (tourneyDetails.prizeList as IPrizeListData[])
    : ([] as IPrizeListData[])

  const winnerList: IWinnerListData[] = tourneyDetails?.winnerList?.length
    ? (tourneyDetails.winnerList as IWinnerListData[])
    : ([] as IWinnerListData[])

  const contents: ContentObject[] = []

  const currentBigBlind: number = useMemo((): number => {
    if (currentBlindLevel?.bigBlind) {
      return currentBlindLevel?.bigBlind
    }
    return stakeDetails[0]?.bigBlind || 0
  }, [currentBlindLevel?.bigBlind, stakeDetails])

  const totalEntries = uniquePlayerCount + reentryRebuyCount

  if (totalEntries > 0) {
    const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries, false, true, true, false)

    if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(tournamentStatus)) {
      const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayerCount, false, true, true, false)
      contents.push({
        value: `${remainingPlayersCount}/${totalEntriesFormatted}`,
        label: 'Remaining Players',
        image: images.image_games_tournament_players
      })
    } else {
      contents.push({ value: String(totalEntriesFormatted), label: 'Total Entries', image: images.image_games_tournament_players })
    }
  }

  const totalPrizeAmount = convertNumberToCommasKLC(totalPrizePool, true, false, true, false)
  contents.push({ value: String(totalPrizeAmount), label: 'Prize Pool', image: images.image_games_tournament_prize })

  if (prizeList?.length) {
    const paidPlacesCount = convertNumberToCommasKLC(prizeList.length, false, true, true, false)
    contents.push({ value: String(paidPlacesCount), label: 'Places Paid', image: getImage('coins_two_without_background') })
  }

  const [searchInput, setSearchInput] = useState('')
  const currentUser: IRankListData | undefined = playerEntriesList?.find(
    (item: IRankListData) => item.userId === Number(store.AuthStore.userId)
  )
  const showPrize =
    Number(tournamentStatus) === TOURNEY_LIST_STATUS.FINISHED || (!isLateRegistrationActive && remainingPlayerCount <= prizeList?.length)

  const playerEntriesFilteredList: IRankListData[] =
    playerEntriesList?.filter((item: IRankListData) => (item.userName || '').toLowerCase().startsWith(searchInput.toLowerCase())) || []
  const isPlayerEntriesListEmpty = playerEntriesList?.length === 0
  const isFilterListAndEmpty = !isPlayerEntriesListEmpty && playerEntriesFilteredList.length === 0
  const isSearchTappedOnce = useRef(false)

  const onSearchFilter = useRef((text: string): void => {
    const trimmedText = text.trim()
    setSearchInput(trimmedText)
  }).current

  const onSearchTapped = useCallback((): boolean => {
    if (!isSearchTappedOnce.current) {
      isSearchTappedOnce.current = true
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_PLAYER_SEARCH, store.AuthStore, {
        tournamentId: tourney?.tourneyId || '',
        tournamentName: tourney?.tourneyName || ''
      })
    }
    return false
  }, [tourney?.tourneyId, tourney?.tourneyName])

  const SearchFilter = useMemo(() => {
    if (tourney?.lobbyId === LOBBY_TYPE.SNG || isPlayerEntriesListEmpty) return null
    return (
      <View testID={'tournament-player-search'}>
        <FilterSearchInput
          onSearchFilter={onSearchFilter}
          placeholder={translate('tourney.searchPlaceholderEntries')}
          eventOnSearchTap={onSearchTapped}
        />
      </View>
    )
  }, [isPlayerEntriesListEmpty, onSearchFilter, onSearchTapped, tourney?.lobbyId])

  const openCareerProfile = useRef((userId: number, userName: string): void => {
    navigation.navigate('DrawerMyCareer', { userId, userName, from: 'HomeTourneyEntries' })
  }).current

  const renderItem = useCallback(({ item }: { item: IRankListData }) => {
    let userPrize: IPrizeListData | IWinnerListData | undefined = undefined
    if (showPrize) {
      if (tournamentStatus === TOURNEY_LIST_STATUS.FINISHED && winnerList?.length) {
        userPrize = winnerList.find((prize: IWinnerListData) => Number(item.rank) === Number(prize.rank))
      } else if (item.status === 0 && prizeList?.length) {
        userPrize = prizeList.find((prize: IPrizeListData) => Number(item.rank) === Number(prize.rank))
      }
    }
    const isBusted = item.walletAmount === 0
    const showTableIcon =
        !userPrize && !isBusted && [TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED].includes(tournamentStatus)
    const isFadeOut = showTableIcon ? false : tournamentStatus !== TOURNEY_LIST_STATUS.FINISHED

    if (
      (tournamentStatus === TOURNEY_LIST_STATUS.REGISTERING || tournamentStatus === TOURNEY_LIST_STATUS.LATE_REG) &&
        !(item.walletAmount > 0) &&
        !isBusted
    ) {
      item.walletAmount = startingStack || 0
    }

    return (
      <EntriesRow
        userPrize={userPrize}
        isCurrentUser={item.isFooter && (item.userId === currentUser?.userId)}
        item={item}
        openTable={openTable}
        openCareerProfile={openCareerProfile}
        showTableIcon={showTableIcon}
        isBusted={isBusted}
        isFadeOut={isFadeOut}
        bigBlind={currentBigBlind}
        showInBB={store.PokerTables.isStackInBBTourney}
      />
    )
  }, [
    showPrize,
    tournamentStatus,
    currentUser?.userName,
    openTable,
    openCareerProfile,
    currentBigBlind,
    store.PokerTables.isStackInBBTourney,
    winnerList,
    prizeList,
    startingStack
  ])

  const RenderFooter = useCallback(() => renderItem({ item: { ...currentUser, isFooter: true } }), [currentUser, renderItem])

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

        {tournamentStatus === TOURNEY_LIST_STATUS.FINISHED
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
  ), [contents, onBBToggle, store.PokerTables.isStackInBBTourney, tournamentStatus])

  return (
    <View style={styles.Container}>
      {
        <>
          {SearchFilter}
          <CustomFlashList
            keyboardShouldPersistTaps={'handled'}
            data={playerEntriesFilteredList}
            renderItem={renderItem}
            estimatedItemSize={ITEM_HEIGHT}
            ListHeaderComponent={HeaderComponent}
            ListEmptyComponent={() => (
              <View style={styles.ErrorlottieTopMargin}>
                <GenericErrorLottie
                  {...(isFilterListAndEmpty ? emptyFilteredListProps : emptyPlayerListProps)}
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
