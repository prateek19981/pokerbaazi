import React, { forwardRef, Fragment, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { FlashList } from '@shopify/flash-list'

import { CustomFastText, CustomImage, CustomTouchableOpacity, GenericErrorLottie, Icon, ModalType, Shimmer, SwipeModal, SwipeModalRef } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, getMillis, formatDate, images, trackEventCleverTap, TRACK_EVENTS, getGameListType, formatBlinds } from '@utils'
import { LeaderboardGameType } from '@constants'
import { translate } from '@translate'
import { getImage, SVGS } from '@assets'
import { useStores } from '@models'
import { colors } from '@theme'

import { LIST_ITEM_HEIGHT, styles } from './poker-modal-leaderboard.styles'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

interface LeaderboardModalData {
  leaderboardData: any
  bigBlind: number
  smallBlind: number
  isTourney: boolean
}

interface LeaderboardData extends LeaderboardModalData {
  leaderboardId: number
  leaderboardGroupId: number
  promotionName: string
  gameFormat: string
  stakesGroup: string
  leaderboardStartDateTime: string
  isAfterStartTime: boolean
  startTime: string
  endTime: string
  startDate: string
  endDate: string
  filterType: string
}

export interface PokerModalLeaderboardRef {
  show: (data: LeaderboardModalData) => void
  hide: () => void
}

export interface PokerModalLeaderboardProps {
  componentsRef: SharedComponentsRef
}

const Loader = () => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

const CountDown = ({ endTime }) => {

  const [timeLeft, setTimeLeft] = useState('00:00:00')
  const timeoutRef = useRef<any>(null)

  const startCountDown = () => {
    clearTimeout(timeoutRef.current)

    const endTimeInMillis = getMillis(endTime, DATE_FORMAT.HH_mm_ss)

    if (endTimeInMillis && typeof endTimeInMillis === 'number') {
      const diffInMillis = endTimeInMillis - Date.now()
      if (diffInMillis > 0) {
        const diffInSeconds = Math.round(diffInMillis / 1000)
        const diffInMinutes = Math.floor(diffInSeconds / 60)
        const diffInHours = Math.floor(diffInMinutes / 60)
        setTimeLeft(`${String(diffInHours).padStart(2, '0')}:${String(diffInMinutes - (60 * diffInHours)).padStart(2, '0')}:${String(Math.floor(diffInSeconds - (60 * diffInMinutes))).padStart(2, '0')}`)
        timeoutRef.current = setTimeout(startCountDown, 1000)
      } else {
        setTimeLeft('00:00:00')
      }
    } else {
      setTimeLeft('00:00:00')
    }

  }

  useEffect(() => {
    startCountDown()
    return () => {
      clearTimeout(timeoutRef.current)
    }

  }, [])

  return (
    <View style={styles.TimeContainer}>
      <Icon name={'watch'} color={colors.palette.white} size={8} />
      <CustomFastText style={styles.TimeLabel}>Ends In</CustomFastText>
      <CustomFastText style={styles.TimeValue}>{timeLeft}</CustomFastText>
    </View>
  )
}

const UserItem = (props: unknown): React.JSX.Element => {
  const { user, active, onLayout } = props
  const { rank, rankUp, rankDown, username, points, prize, isCurrentUser } = user || {}
  return (
    <Fragment key={`user-rank-${rank}`}>
      <View style={isCurrentUser ? active ? styles.CurrentUserListItemContainer : styles.CurrentUserListItemDisabledContainer : styles.RankListItemContainer} onLayout={isCurrentUser ? onLayout : undefined}>
        <View style={styles.RankColumnValue}>
          <View style={styles.RankStatusColumn}>
            {
              rankUp
                ? <Icon name={'profit'} size={8} color={colors.palette.green036} />
                : rankDown
                  ? <Icon name={'loss'} size={8} color={colors.palette.red} />
                  : <CustomFastText style={styles.RankStatus}>-</CustomFastText>
            }
          </View>
          <CustomFastText style={styles.RankColumnValue}>{rank || 'N/R'}</CustomFastText>
        </View>
        <View style={styles.UsernameColumn}>
          <CustomFastText style={styles.UsernameColumnValue} numberOfLines={1}>{username}</CustomFastText>
          {isCurrentUser ? <View style={styles.YouTagContainer}><CustomFastText style={styles.YouTag}>You</CustomFastText></View> : null}
        </View>
        <CustomFastText style={styles.RankColumnValue} numberOfLines={1}>{convertNumberToCommasKLC(points || 0)}</CustomFastText>
        <CustomFastText style={styles.PrizeColumn} numberOfLines={1}>{translate('common.rupee')}{convertNumberToCommasKLC(prize || 0)}</CustomFastText>
        {(isCurrentUser && active) ? (<Shimmer />) : null}
      </View>
      <View style={styles.ListItemDivider} />
    </Fragment>
  )
}

const LeaderboardInfo = (props: any) => {

  const { data, showTabs, isLoading, isCurrentSelected, onCurrentPress, onPreviousPress, onRetryPress, onLeaderboardPress, onViewAllLeaderboardPress } = props
  const { promotionName, stakesGroup, currentUserData, endTime, userList, prizePool, paidPlaces, smallBlind, bigBlind } = data || {}

  const scrollRef = useRef<FlashList<any>>(null)
  const floatingAnimatedValue = useSharedValue(0)
  const containerHeight = useRef(0)

  const currentUserIndex = currentUserData?.index || 0

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: floatingAnimatedValue.value
  }))

  const checkFloatingVisibility = useCallback(() => {
    if (currentUserIndex && containerHeight.current > LIST_ITEM_HEIGHT * (currentUserIndex + 1)) {
      floatingAnimatedValue.value = 0
    } else {
      floatingAnimatedValue.value = 1
    }
  }, [currentUserIndex])

  const onContainerLayout = useCallback(({ nativeEvent }) => {
    containerHeight.current = nativeEvent.layout.height - 20
    checkFloatingVisibility()
  }, [currentUserIndex])

  const onListLoad = useCallback(() => {
    isCurrentSelected && currentUserIndex && scrollRef.current?.scrollToIndex({ animated: true, index: currentUserIndex })
  }, [currentUserIndex])

  const onScroll = useCallback(({ nativeEvent }) => {
    if (currentUserIndex && nativeEvent.contentOffset.y + containerHeight.current > LIST_ITEM_HEIGHT * (currentUserIndex + 1)) {
      floatingAnimatedValue.value = 0
    } else {
      floatingAnimatedValue.value = 1
    }
  }, [currentUserIndex])

  const renderItem = useCallback(({ item }) => <UserItem key={`user-${item.username}`} user={item} active={isCurrentSelected} />, [isCurrentSelected])

  return (
    <View style={styles.LeaderboardContainer}>
      {showTabs || promotionName
        ? (
          <View style={styles.HeaderContainer}>
            <View style={styles.HeaderSubContainer}>
              <CustomImage source={getImage('podium_star')} style={styles.HeaderImage} />
              <CustomFastText style={styles.HeaderTitleText}>Leaderboard</CustomFastText>
            </View>
            <CustomTouchableOpacity activeOpacity={0.8} onPress={onViewAllLeaderboardPress} style={styles.LeaderboardTagContainer}>
              <CustomFastText style={styles.TagText}>View all</CustomFastText>
              <Icon size={9} name={'more-arrow'} color={colors.palette.white} />
            </CustomTouchableOpacity>
          </View>
        )
        : null}
      {showTabs
        ? (
          <View style={styles.TabsContainer}>
            <CustomTouchableOpacity style={styles.TabItemContainer} onPress={onCurrentPress}>
              <CustomFastText style={styles.TabTitle}>Current</CustomFastText>
              {isCurrentSelected ? <View style={styles.TabBottomBar} /> : null}
            </CustomTouchableOpacity>

            <CustomTouchableOpacity style={styles.TabItemContainer} onPress={onPreviousPress}>
              <CustomFastText style={styles.TabTitle}>Previous</CustomFastText>
              {!isCurrentSelected ? <View style={styles.TabBottomBar} /> : null}
            </CustomTouchableOpacity>
          </View>
        )
        : null}

      {promotionName
        ? (
          <View style={styles.LeaderboardDetailsContainer}>
            <CustomTouchableOpacity style={styles.LeaderboardNameContainer} onPress={onLeaderboardPress}>
              <CustomFastText style={styles.LeaderboardName}>{promotionName}</CustomFastText>
              <View style={styles.ArrowButton}>
                <Icon name={'more-arrow'} color={colors.palette.white} size={8} />
              </View>
            </CustomTouchableOpacity>

            <View style={styles.LeaderboardTileContainer}>
              <View style={styles.LeaderboardStakeContainer}>
                <View style={styles.StakeContainer}>
                  <SVGS.CoinPlain />
                  <CustomFastText style={styles.StakeText}>
                    {String(stakesGroup).toUpperCase()} ({formatBlinds(`${smallBlind}/${bigBlind}`)})
                  </CustomFastText>
                </View>
                {isCurrentSelected ? <CountDown endTime={endTime} /> : null}
              </View>
              <View style={styles.LeaderboardDetailsBottomContainer}>
                <View style={styles.LeaderboardDetailsItemBottomContainer}>
                  <CustomImage source={getImage('trophy_star_background')} style={styles.BottomIcon} />
                  <View style={styles.BottomItemTextContainer}>
                    <CustomFastText style={styles.BottomItemLabel}>Prize</CustomFastText>
                    <CustomFastText style={styles.BottomItemValue}>{prizePool}</CustomFastText>
                  </View>
                </View>
                <View style={styles.LeaderboardDetailsItemBottomContainer}>
                  <CustomImage source={getImage('coins_two_background')} style={styles.BottomIcon} />
                  <View style={styles.BottomItemTextContainer}>
                    <CustomFastText style={styles.BottomItemLabel}>Paid Places</CustomFastText>
                    <CustomFastText style={styles.BottomItemValue}>{paidPlaces}</CustomFastText>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )
        : isLoading
          ? (
            <Loader />
          )
          : (
            <View style={styles.LoaderContainer}>
              <GenericErrorLottie
                detail={'Unable to fetch data. Please try again after some time'}
                lottieSource={images.image_no_chats}
                isLottie={false}
                isImage={true}
                actionText={'RETRY'}
                onPress={onRetryPress}
              />
            </View>
          )}

      {userList?.length
        ? (
          <>
            <View style={styles.RankingHeaderContainer}>
              <CustomFastText style={styles.RankColumn}> Rank</CustomFastText>
              <CustomFastText style={styles.UsernameColumn}>Player</CustomFastText>
              <CustomFastText style={styles.RankColumn}>Coins</CustomFastText>
              <CustomFastText style={styles.PrizeColumn}>Prize</CustomFastText>
            </View>

            <View style={styles.UserListContainer} onLayout={onContainerLayout}>
              <FlashList
                ref={scrollRef}
                onScroll={currentUserIndex ? onScroll : undefined}
                contentContainerStyle={styles.UserListScrollContainer}
                renderItem={renderItem}
                data={userList}
                estimatedItemSize={LIST_ITEM_HEIGHT}
                onLoad={onListLoad}
                initialScrollIndex={isCurrentSelected ? Math.max(currentUserIndex - 10, 0) : 0}
              />
              <Reanimated.View style={[styles.UserStickyTile, animatedStyle]}>
                <UserItem user={currentUserData} active={isCurrentSelected} />
              </Reanimated.View>
            </View>
          </>
        )
        : null}
    </View>
  )
}

export const PokerModalLeaderboard = forwardRef((_props: PokerModalLeaderboardProps, ref: Ref<PokerModalLeaderboardRef>) => {
  const store = useStores()
  const navigation = useNavigation()

  const { userId: currentUserId, userNickname } = store.AuthStore

  const leaderboardModalRef = useRef<SwipeModalRef | null>(null)
  const leaderboardModalData = useRef<LeaderboardModalData | null>(null)
  const previousLeaderboardId = useRef<number | null>(null)
  const previousLeaderboardRanks = useRef<{ [key: number]: ObjectTypeNumber }>({})

  const [commonLeaderboardData, setCommonLeaderboardData] = useState<LeaderboardData | null>(null)
  const [isLoading, setLoading] = useState<boolean>(false)
  const [currentData, setCurrentData] = useState<LeaderboardData | null>(null)
  const [previousData, setPreviousData] = useState<LeaderboardData | null>(null)
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [selectedTab, setSelectedTab] = useState<string>('current')

  const isCurrent = selectedTab === 'current'
  const data = isCurrent ? currentData : previousData

  const fetchLeaderboardData = async (selectedTab = 'current') => {
    const isCurrent = selectedTab === 'current'

    setSelectedTab(selectedTab)

    const table = store.PokerTables.activeTable
    const gameState = table?.c?.gameState

    if (gameState) {
      trackEventCleverTap(TRACK_EVENTS.LB_DETAILS_CLICKED, store.AuthStore, {
        gameType: gameState.gameType,
        listType: getGameListType(gameState),
        bigBlind: gameState.gameBigBlind,
        gameNumberOfSeats: gameState.gameNumberOfSeats,
        activePlayer: gameState.userSeats?.length,
        miniGameTypeId: table.gameId,
        tableId: table.roomId,
        tabName: selectedTab
      })
    }

    if ((isCurrent && currentData) || (!isCurrent && previousData)) return

    setLoading(true)

    if (leaderboardModalData.current) {
      const { miniGameTypeId, bigBlind } = leaderboardModalData.current.leaderboardData
      const leaderboardData = commonLeaderboardData ? commonLeaderboardData : await store.LeaderboardStore.fetchLeaderboardForTable({ miniGameTypeId, bigBlind })

      if (leaderboardData) {
        const leaderboardId = isCurrent ? leaderboardData.leaderboardId : previousLeaderboardId.current

        const userData = await store.LeaderboardStore.fetchTableLeaderBoardUsers(
          leaderboardId,
          currentData?.isTourney ? LeaderboardGameType.TournamentLeaderboard : LeaderboardGameType.CashLeaderboard
        )

        if (userData) {
          if (isCurrent) {
            previousLeaderboardId.current = userData.previousLeaderboardId
            if (!previousLeaderboardRanks.current[leaderboardId]) {
              previousLeaderboardRanks.current[leaderboardId] = {}
            }
          }

          userData.userList.forEach((user: LeaderboardUserType, index: number) => {
            if (isCurrent) {
              if (previousLeaderboardRanks.current[leaderboardId][user.userId]) {
                user.rankUp = previousLeaderboardRanks.current[leaderboardId][user.userId] > user.rank
                user.rankDown = previousLeaderboardRanks.current[leaderboardId][user.userId] < user.rank
              } else {
                user.rankUp = true
              }
              previousLeaderboardRanks.current[leaderboardId][user.userId] = user.rank
            }
            if (user.userId === currentUserId) {
              user.index = index
              userData.currentUserData = user
            }
          })

          if (userData.currentUserData) {
            userData.currentUserData.isCurrentUser = true
          } else {
            userData.currentUserData = { username: userNickname, isCurrentUser: true }
          }

          if (leaderboardModalData.current) {
            const dataSetter = isCurrent ? setCurrentData : setPreviousData
            leaderboardData && setCommonLeaderboardData(leaderboardData)
            dataSetter({
              ...(leaderboardModalData.current.leaderboardData || {}),
              ...(leaderboardData || {}),
              leaderboardId,
              leaderboardGroupId: userData.leaderboardGroupId,
              smallBlind: leaderboardModalData.current.smallBlind,
              bigBlind: leaderboardModalData.current.bigBlind,
              isTourney: leaderboardModalData.current.isTourney,
              userList: userData.userList || [],
              filterType: userData.filterType,
              startDate: userData.startDate,
              startTime: userData.startTime,
              endDate: userData.endDate,
              endTime: userData.endTime,
              gameFormat: userData.gameFormat,
              currentUserData: userData.currentUserData
            })
          }
        }
      }
    }
    setLoading(false)
  }

  const show = (data: LeaderboardModalData) => {
    leaderboardModalData.current = data
    fetchLeaderboardData('current')
    setIsVisible(true)
  }

  const hide = useRef(() => leaderboardModalRef.current?.hide()).current

  const onCurrentPress = () => fetchLeaderboardData('current')

  const onPreviousPress = () => fetchLeaderboardData('previous')

  const onRetryPress = () => fetchLeaderboardData(selectedTab)

  const onLeaderboardPress = () => {
    if (data) {
      const params = {
        name: data.promotionName,
        promotionName: data.promotionName,
        gameFormat: data.gameFormat,
        gameType: data.isTourney ? LeaderboardGameType.TournamentLeaderboard : LeaderboardGameType.CashLeaderboard,
        groupId: data.leaderboardGroupId,
        leaderboardId: data.leaderboardId,
        stakesGroup: data.stakesGroup,
        leaderboardDate: formatDate(data.leaderboardStartDateTime, DATE_FORMAT.YYYY_MM_DD),
        leaderboardTime: formatDate(data.leaderboardStartDateTime, DATE_FORMAT.HH_mm_ss),
        isAfterStartTime: data.isAfterStartTime,
        startTime: data.startTime,
        endTime: data.endTime,
        startDate: data.startDate,
        endDate: data.endDate,
        filterType: data.filterType,
        goBackRoute: 'PokerTableMain'
      }
      navigation.navigate('LeaderboardInfo', params)
      hide()
    }
  }

  const onViewAllLeaderboardPress = () => {
    if (data) {
      if (data?.isTourney) {
        navigation.navigate('TournamentLeaderboard', { listType: 'TournamentLeaderboard' })
      } else {
        navigation.navigate('Leaderboards', { goBackRoute: null, goBackRouteParams: null })
      }
      hide()
    }
  }

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setCurrentData(null)
    setPreviousData(null)
    setCommonLeaderboardData(null)
    previousLeaderboardId.current = null
    leaderboardModalData.current = null
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) return null

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalLeaderboard'}
      ref={leaderboardModalRef}
      onBackdropPress={hide}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      showHeader={false}
      enableSwipe={Device.isIOS}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.MainContainer}
      onModalHide={onModalHide}
      modalType={ModalType.REANIMATED}
    >
      {
        isCurrent
          ? (
            <LeaderboardInfo
              key={'current-leaderboard'}
              data={currentData}
              isLoading={isLoading}
              closeModal={hide}
              isCurrentSelected={isCurrent}
              onCurrentPress={onCurrentPress}
              onPreviousPress={onPreviousPress}
              onRetryPress={onRetryPress}
              onLeaderboardPress={onLeaderboardPress}
              onViewAllLeaderboardPress={onViewAllLeaderboardPress}
              showTabs={previousLeaderboardId.current}
            />
          )
          : (
            <LeaderboardInfo
              key={'previous-leaderboard'}
              data={previousData}
              isLoading={isLoading}
              closeModal={hide}
              isCurrentSelected={isCurrent}
              onCurrentPress={onCurrentPress}
              onPreviousPress={onPreviousPress}
              onRetryPress={onRetryPress}
              onLeaderboardPress={onLeaderboardPress}
              onViewAllLeaderboardPress={onViewAllLeaderboardPress}
              showTabs={previousLeaderboardId.current}
            />
          )
      }
    </SwipeModal>
  )
})

PokerModalLeaderboard.displayName = 'PokerModalLeaderboard'
