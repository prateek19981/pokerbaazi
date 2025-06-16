import { getImage } from '@assets'
import { DEFAULT_BLIND_LEVEL, DEFAULT_DYNAMIC_DATA, IBlindStructureData, ICombinedPrizeListData, IDynamicLobbyData, IPrizeListData, IRankListData, IWinnerListData, TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import { CustomFastText, CustomFlashList, CustomTouchableOpacity, FilterSearchInput, GenericErrorLottie, Switch } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { useFocusEffect } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { getFormattedPrize, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { TTourneyRequestsReturnType } from '../../../../models/home-tourney-v2/tourney-details'
import { EntriesRow } from '../entries-row/entries-row'
import { ITEM_HEIGHT } from '../entries-row/entries-row.styles'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { TabLoader } from '../tab-loader/tab-loader'
import { TabScreenProps } from '../tab-screen.props'
import { emptyFilteredListProps, emptyPlayerListProps, ErrorLottieTopMargin, makeStyles } from './entries.styles'

interface ICustomRankListData extends IRankListData {
  isFooter?: boolean
}

export const Entries: FC<TabScreenProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { openTableWithUserId, tourney, tourneyDetails, showBubbleRefundModal } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [prizeListData, setPrizeListData] = useState<IPrizeListData[]>([])
  const [winnerListData, setWinnerListData] = useState<IWinnerListData[]>([])
  const [searchInput, setSearchInput] = useState('')

  const [rankListData, currentUser, isPlayerEntriesListEmpty]: [IRankListData[], ICustomRankListData | undefined, boolean] = useMemo(() => {

    const rankList = (tourneyDetails?.playerEntriesList?.length ? tourneyDetails.playerEntriesList : []) as IRankListData[]

    const currentUser: ICustomRankListData | undefined = rankList?.find(
      (item: IRankListData) => item.userId === Number(store.AuthStore.userId)
    )
    return [rankList, currentUser, rankList.length === 0]
  }, [tourneyDetails?.playerEntriesList, store.AuthStore.userId])

  const playerEntriesFilteredList: IRankListData[] = useMemo(() => rankListData.filter((item: IRankListData) => (item.userName || '').toLowerCase().startsWith(searchInput.toLowerCase())) || [], [searchInput, rankListData])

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
    totalPrizePool = 0,
    paidPlaces = 0,
    startingStack = 0,
    tournamentTypeId,
    prizeType,
    isMultiDay = false,
    isFinalDay = false
  } = dynamicLobbyData

  const isMultiDayChild = isMultiDay && !isFinalDay

  const isPSL = tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const onBBToggle = useRef(() => {
    store.PokerTables.toggleStackInBB(true)
  }).current

  const currentBigBlind: number = useMemo((): number => {
    if (currentBlindLevel?.bigBlind) {
      return currentBlindLevel?.bigBlind
    }
    return stakeDetails[0]?.bigBlind || 0
  }, [currentBlindLevel?.bigBlind, stakeDetails])

  const contents: ContentObject[] = []
  const totalEntries = uniquePlayerCount + reentryRebuyCount
  const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries ||  0, false, true, true, false)

  if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(tournamentStatus)) {
    const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayerCount, false, true, true, false)
    contents.push({
      value: `${remainingPlayersCount}/${totalEntriesFormatted}`,
      label: 'Remaining',
      image: getImage('entries_icon_v2')
    })
  } else {
    contents.push({ value: String(totalEntriesFormatted), label: 'Total Entries', image: getImage('entries_icon_v2') })
  }

  const totalPrizeAmount = getFormattedPrize(totalPrizePool || '-', prizeType, false, true, false)
  contents.push({ value: String(totalPrizeAmount), label: 'Prize Pool', image: getImage('prize_icon_v2') })

  if (!isMultiDayChild) {
    const paidPlacesCount = convertNumberToCommasKLC(paidPlaces || '-', false, true, true, false)
    contents.push({ value: String(paidPlacesCount), label: 'Places Paid', image: getImage('paid_icon_v2') })
  }

  const showPrize =
    (Number(tournamentStatus) === TOURNEY_LIST_STATUS.FINISHED || (!isLateRegistrationActive && remainingPlayerCount <= prizeListData?.length)) && !isMultiDayChild

  const isFilterListAndEmpty = !isPlayerEntriesListEmpty && playerEntriesFilteredList.length === 0
  const isSearchTappedOnce = useRef(false)

  const onSearchFilter = useRef((text: string): void => {
    const trimmedText = text.trim()
    setSearchInput(trimmedText)
  }).current

  const onSearchTapped = useCallback((): boolean => {
    if (!isSearchTappedOnce.current) {
      isSearchTappedOnce.current = true
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_PLAYER_SEARCH, store.AuthStore.userTypeInfo, {
        tournamentId: tourney?.tourneyId || '',
        tournamentName: tourney?.tourneyName || ''
      })
    }
    return false
  }, [tourney?.tourneyId, tourney?.tourneyName])

  const SearchFilter = useMemo(() => (
    <View testID={'tournament-player-search'}>
      <FilterSearchInput
        onSearchFilter={onSearchFilter}
        placeholder={translate('tourney.searchPlaceholderEntries')}
        eventOnSearchTap={onSearchTapped}
      />
    </View>
  ), [onSearchFilter, onSearchTapped])

  const openCareerProfile = useRef((userId: number, userName: string): void => {
    navigation.navigate('DrawerMyCareer', { userId, userName, from: 'HomeTourneyEntries' })
  }).current

  const renderItem = useCallback(({ item }: { item: ICustomRankListData }) => {
    let userPrize: IPrizeListData | IWinnerListData | undefined = undefined
    if (showPrize) {
      if (tournamentStatus === TOURNEY_LIST_STATUS.FINISHED && winnerListData?.length) {
        userPrize = winnerListData.find((prize: IWinnerListData) => Number(item.rank) === Number(prize.rank))
      } else if (item.status === 0 && prizeListData?.length) {
        userPrize = prizeListData.find((prize: IPrizeListData) => Number(item.rank) === Number(prize.rank))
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
        isCurrentUser={item.isFooter === true && (item.userId === currentUser?.userId)}
        item={item}
        openTableWithUserId={openTableWithUserId}
        openCareerProfile={openCareerProfile}
        showTableIcon={showTableIcon}
        isBusted={isBusted}
        isFadeOut={isFadeOut}
        bigBlind={currentBigBlind}
        showInBB={store.PokerTables.isBBTourneySelected}
        showBubbleRefundModal={showBubbleRefundModal}
        isPSL={isPSL}
        prizeType={prizeType}
      />
    )
  }, [
    showPrize,
    tournamentStatus,
    currentUser?.userId,
    openTableWithUserId,
    openCareerProfile,
    currentBigBlind,
    store.PokerTables.isBBTourneySelected,
    winnerListData,
    prizeListData,
    startingStack
  ])

  const RenderFooter = useCallback(() => {
    if (currentUser) {
      return (
        <View style={styles.FooterRowContainer}>
          {renderItem({ item: { ...currentUser, isFooter: true } })}
        </View>
      )
    }
    return null
  }, [currentUser, renderItem])

  const ListEmptyComponent = useCallback(() => (
    <View style={ErrorLottieTopMargin}>
      <GenericErrorLottie
        {...(isFilterListAndEmpty ? emptyFilteredListProps : emptyPlayerListProps)}
        actionText={''}
        isLottie={false}
        isImage={true}
      />
    </View>
  ), [isFilterListAndEmpty])

  const HeaderComponent = useMemo(() => (
    <View style={styles.HeaderOuterContainer}>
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
              <Switch disabled={true} value={store.PokerTables.isBBTourneySelected} style={styles.SwitchStyle} />
            </CustomTouchableOpacity>
          )}
      </View>
    </View>
  ), [contents, onBBToggle, store.PokerTables.isBBTourneySelected, tournamentStatus])

  const getData = useRef(async () => {
    if (tourneyDetails) {
      const promiseRequests: TTourneyRequestsReturnType = [
        new Promise((resolve) => tourneyDetails.getRankListNew().then(resolve)),
        new Promise((resolve) => tourneyDetails.getPrizeListNew().then(resolve))
      ]
      if (tournamentStatus === TOURNEY_LIST_STATUS.FINISHED) {
        promiseRequests.push(new Promise((resolve) => tourneyDetails.getWinnerListNew().then(resolve)))
      }
      const result = await Promise.all(promiseRequests)
      if (result) {
        const prizeListResult = result[1] as ICombinedPrizeListData
        setPrizeListData(prizeListResult?.prizeList || [])

        if (tournamentStatus === TOURNEY_LIST_STATUS.FINISHED) {
          const winnerListResult = result[2] as IWinnerListData[]
          setWinnerListData(winnerListResult?.length ? winnerListResult : [])
        }
      }
    }
    setIsLoading(false)
  }).current

  const onRefresh = useRef(async () => {
    setIsRefreshing(true)
    await getData()
    setIsRefreshing(false)
  }).current

  useFocusEffect(useCallback(() => {
    getData()
  }, []))

  return (
    <>
      <View style={styles.Container}>
        {SearchFilter}
        {isLoading
          ? (
            <TabLoader />
          )
          : (
            <CustomFlashList
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              keyboardShouldPersistTaps={'handled'}
              data={playerEntriesFilteredList}
              renderItem={renderItem}
              extraData={store.PokerTables.isBBTourneySelected}
              estimatedItemSize={ITEM_HEIGHT}
              ListHeaderComponent={HeaderComponent}
              ListEmptyComponent={ListEmptyComponent}
              contentContainerStyle={styles.FlatListContentContainer}
            />
          )}
      </View>
      {currentUser ? <RenderFooter /> : null}
    </>
  )
})
