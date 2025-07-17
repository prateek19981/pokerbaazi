import {
  DEFAULT_DYNAMIC_DATA,
  GameState,
  ICombinedPrizeListData,
  IDynamicLobbyData,
  IPrizeListData,
  IRankListData,
  IWinnerListData,
  TOURNAMENT_PRIZE_TYPE,
  TOURNAMENT_TYPE_MAP
} from '@baazi-games/connector-services'
import { Device } from '@baazi-games/rn-utils-device'

import { AnimationType, CustomFastText, CustomPressable, FilterSearchInput, GenericErrorLottie, IconHeader } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { FlashList } from '@shopify/flash-list'
import { colors } from '@theme'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FunctionComponent, JSX, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import Reanimated, { FadeIn, FadeInDown, runOnJS } from 'react-native-reanimated'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { ITourneyHeaderData } from '../../poker-modal-mini-tourney-v2.props.ts'
import { RankingListRow } from '../ranking-list-row/ranking-list-row'
import { ITEM_HEIGHT } from '../ranking-list-row/ranking-list-row.styles'
import { TabLoader } from '../tab-loader/tab-loader'
import { styles } from './ranking-list.styles'
import { TTourneyRequestsReturnType } from 'app/models/home-tourney-v2/tourney-details.ts'
import { translate } from '@translate'

const EmptyList = (): JSX.Element => (
  <GenericErrorLottie
    containerStyle={styles.EmptyListContainer}
    detail={'No players found'}
    lottieSource={images.image_no_chats}
    isLottie={false}
    isImage={true}
  />
)

const ListHeader = ({ isBounty }): JSX.Element => (
  <View style={styles.ListHeader}>
    <CustomFastText style={styles.RankHeader}>Rank</CustomFastText>
    <CustomFastText style={styles.NameHeader}>Name</CustomFastText>
    <CustomFastText style={styles.ChipHeader}>Chip-stack</CustomFastText>
    {isBounty && <CustomFastText style={styles.BountyHeader}>Bounty</CustomFastText>}
  </View>
)

const getIsSelfUser = (userNickname: string, userName: string | undefined): boolean => {
  const indexOfReentry = userName?.indexOf('(') || -1
  return (
    userName?.toLowerCase() === userNickname.toLowerCase() ||
    (indexOfReentry > 0 && userName?.substring(0, indexOfReentry).toLowerCase() === userNickname.toLowerCase())
  )
}

const getSelfClickScrollIndex = (playerItemUserIndex: number): number => {
  if (playerItemUserIndex >= 0 && playerItemUserIndex <= 6) {
    return 0
  } else {
    return playerItemUserIndex - 2
  }
}

interface RankingListProps {
  tourneyHeaderData: ITourneyHeaderData
  openTableWithUserId: (userId: number) => Promise<void>
}

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const { openTableWithUserId, tourneyHeaderData } = props
  const store = useStores()

  const { isMiniLobbySearchEnabled = false } = store.AppStaticConfigStore.tournamentConfig || {}

  const dynamicLobbyData: IDynamicLobbyData = (tourneyHeaderData.tourneyLobby?.dynamicLobbyData ||
    DEFAULT_DYNAMIC_DATA) as IDynamicLobbyData

  const listRef = useRef<FlashList<IRankListData>>(null)
  const isSearchTappedOnce = useRef(false)
  const [selfItem, setSelfItem] = useState<IRankListData | null | undefined>(null)
  const [loading, setLoading] = useState(true)
  const [rankListData, setRankListData] = useState<IRankListData[]>([])
  const [prizeList, setPrizeList] = useState<IPrizeListData[] | IWinnerListData[]>([])
  const [scrollTo, setScrollTo] = useState(0)
  const [searchInput, setSearchInput] = useState('')
  const isPSL = dynamicLobbyData?.tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const prizeType = dynamicLobbyData?.prizeType ?? TOURNAMENT_PRIZE_TYPE.MONEY
  const onScrollListener = (event: NativeSyntheticEvent<NativeScrollEvent>): void => {
    const positionY = event.nativeEvent.contentOffset.y

    if (positionY > ITEM_HEIGHT * 5) {
      runOnJS(setScrollTo)(1)
    } else {
      runOnJS(setScrollTo)(0)
    }
  }

  const rankList: IRankListData[] = useMemo(() => rankListData?.filter((item: IRankListData) => (item.userName || '').toLowerCase().startsWith(searchInput.toLowerCase())) || [], [searchInput, rankListData])

  const isMultiDayChild = dynamicLobbyData?.isMultiDay && !dynamicLobbyData?.isFinalDay

  const isFinished = useMemo(
    () => Number(dynamicLobbyData?.tournamentStatus) === TOURNEY_LIST_STATUS.FINISHED,
    [dynamicLobbyData?.tournamentStatus]
  )

  const playerItemUserIndex: number = useMemo(() => {
    if (rankList?.length) {
      return rankList.findIndex((item: IRankListData) =>
        getIsSelfUser(store.AuthStore.userNickname || '', item.userName ? String(item.userName) : '')
      )
    }
    return -1
  }, [rankList])

  const renderItem = useCallback(({ item }: { item: IRankListData }): JSX.Element => {
    const isHighlight = getIsSelfUser(store.AuthStore.userNickname || '', item.userName || '')

    let userPrize: IPrizeListData | null | undefined | IWinnerListData = null
    const isBusted = item.status === 0

    const showUserPrize = (isFinished || (isBusted && !dynamicLobbyData?.isLateRegistrationActive && item.rank <= (prizeList?.length || 0))) && !isMultiDayChild
    if (showUserPrize) {
      userPrize = prizeList?.length ? prizeList?.find((prize: IPrizeListData | IWinnerListData) => item.rank === prize.rank) : null
    }

    const showTableIcon = !userPrize && !isBusted

    if (
      (dynamicLobbyData?.tournamentStatus === TOURNEY_LIST_STATUS.REGISTERING ||
          dynamicLobbyData?.tournamentStatus === TOURNEY_LIST_STATUS.LATE_REG) &&
        !(item.walletAmount > 0) &&
        !isBusted
    ) {
      item.walletAmount = dynamicLobbyData?.startingStack || 0
    }

    const gameState: GameState | undefined = tourneyHeaderData?.table?.c?.gameState
    const walletAmount = PokerGameUtils.getFormattedGameBalance(
      item.walletAmount,
      gameState?.gameBigBlind,
      tourneyHeaderData?.table?.isStackBB,
      true
    )

    return (
      <RankingListRow
        item={item}
        isHighlight={isHighlight}
        isBounty={dynamicLobbyData?.isBounty ?? false}
        walletAmount={walletAmount}
        showTableIcon={showTableIcon}
        userPrize={userPrize}
        isBusted={isBusted}
        openTableWithUserId={openTableWithUserId}
        isPSL={isPSL}
        prizeType={prizeType}
      />
    )
  }, [
    isFinished,
    dynamicLobbyData?.isLateRegistrationActive,
    dynamicLobbyData?.tournamentStatus,
    dynamicLobbyData?.isBounty,
    dynamicLobbyData?.startingStack,
    prizeList,
    tourneyHeaderData?.table,
    openTableWithUserId,
    isMultiDayChild
  ])

  const StickySelfRow = useMemo(() => {
    if (selfItem) {
      const onPress = (): void => {
        listRef.current?.scrollToIndex({ animated: true, index: getSelfClickScrollIndex(playerItemUserIndex) })
      }

      return (
        <>
          <CustomPressable
            useRn={false}
            activeOpacity={0.9}
            animated={Device.isIOS}
            animationType={AnimationType.OPACITY}
            entering={Device.isIOS ? FadeInDown : undefined}
            style={styles.StickyContainer}
            onPress={onPress}
          >
            {renderItem({ item: selfItem })}
          </CustomPressable>
        </>
      )
    }
    return null
  }, [renderItem, selfItem, playerItemUserIndex])

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    const currentUserIndex = viewableItems?.findIndex((item: { item: { userName: string } }) =>
      getIsSelfUser(store.AuthStore.userNickname || '', item.item?.userName || '')
    )
    if (currentUserIndex > -1) {
      setSelfItem(null)
    } else {
      if (playerItemUserIndex > -1) {
        setSelfItem(rankList?.[playerItemUserIndex])
      } else {
        setSelfItem(null)
      }
    }
  }, [playerItemUserIndex, rankList])

  const getData = useRef(async () => {
    setLoading(true)
    const tourneyLobby = tourneyHeaderData?.tourneyLobby
    if (tourneyLobby) {
      const promiseRequests: TTourneyRequestsReturnType = [
        new Promise((resolve) => tourneyLobby.getRankListNew().then(resolve))
      ]
      if (isFinished) {
        promiseRequests.push(new Promise((resolve) => tourneyLobby.getWinnerListNew().then(resolve)))
      } else {
        promiseRequests.push(new Promise((resolve) => tourneyLobby.getPrizeListNew().then(resolve)))
      }
      const result = await Promise.all(promiseRequests)
      if (result) {
        const rankListResult = result[0] as IRankListData[]
        setRankListData(rankListResult?.length ? rankListResult : [])
        if (isFinished) {
          const winnerList = result[1] as IWinnerListData[]
          setPrizeList(winnerList?.length ? winnerList : [])
        } else {
          const prizeListData = result[1] as ICombinedPrizeListData
          setPrizeList(prizeListData?.prizeList || [])
        }
      }
    }
    setLoading(false)
  }).current

  const scrollToTop = useRef(() => {
    listRef.current?.scrollToIndex({ animated: true, index: 0 })
  }).current

  const ScrollToButton = useMemo(() => {
    if (scrollTo) {
      return (
        <CustomPressable
          style={styles.ScrollToButton}
          onPress={scrollToTop}
          animationType={AnimationType.OPACITY}
          useRn={false}
          activeOpacity={0.9}
          animated={true}
          entering={FadeInDown}
        >
          <IconHeader icon={'header-back'} size={30} color={colors.palette.white} style={styles.IconBack} />
        </CustomPressable>
      )
    }
    return null
  }, [scrollTo, scrollToTop])

  const onSearchFilter = useRef((text: string): void => {
    const trimmedText = text.trim()
    setSearchInput(trimmedText)
  }).current

  const onSearchTapped = useCallback((): boolean => {
    if (!isSearchTappedOnce.current) {
      isSearchTappedOnce.current = true
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_PLAYER_SEARCH_MINI_LOBBY, store.AuthStore.userTypeInfo, {
        tournamentId: dynamicLobbyData?.tournamentId || '',
        tournamentName: dynamicLobbyData?.tourneyShortName || dynamicLobbyData?.tournamentName || ''
      })
    }
    return false
  }, [dynamicLobbyData?.tournamentId, dynamicLobbyData?.tournamentName, dynamicLobbyData?.tourneyShortName])

  const SearchFilter = useMemo(() => (
    isMiniLobbySearchEnabled
      ? (
        <View testID={'tournament-mini-lobby-player-search'}>
          <FilterSearchInput
            onSearchFilter={onSearchFilter}
            placeholder={translate('tourney.searchPlaceholderEntries')}
            searchInputContainer={styles.SearchInputContainer}
            isForcedDark={true}
            eventOnSearchTap={onSearchTapped}
          />
        </View>
      )
      : null
  ), [onSearchFilter, onSearchTapped])

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <ListHeader isBounty={dynamicLobbyData?.isBounty} />
      {loading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn} style={styles.ListContainer}>
            {SearchFilter}
            <FlashList
              ref={listRef}
              data={rankList?.length ? rankList : []}
              renderItem={renderItem}
              onScroll={onScrollListener}
              estimatedItemSize={ITEM_HEIGHT}
              keyExtractor={(item, index) => item.userName + index}
              ListEmptyComponent={EmptyList}
              contentContainerStyle={styles.FlashListContentContainer}
              onViewableItemsChanged={onViewableItemsChanged}
            />
          </Reanimated.View>
        )}
      {StickySelfRow}
      {ScrollToButton}
    </>
  )
})
