import React, { JSX, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import  { FadeInUp, interpolate, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomImage, CustomImageBackground, CustomReanimatedFastText, CustomReanimatedShadowedView, CustomTouchableOpacity, Icon } from '@components'
import { DATE_FORMAT, Device, formatDate, TRACK_EVENTS, trackEventCleverTap, transformDateTime } from '@utils'
import { LeaderboardGameFormat, LeaderboardGameType, LOBBY_ID, TOURNEY_TYPE } from '@constants'
import { StoreRef, useStores } from '@models'
import { translate } from '@translate'
import { getImage } from '@assets'

import { styles } from './cash-game-list-leaderboard-item.styles'
import { colors } from '@theme'

interface CashGameListLeaderboardItemProps {
  cashGame?: CashGameGroupType
}

interface LeaderboardData {
  groupId: number
  leaderboardId: number
  prizePool: number
  paidPlaces: number
  promotionName: string
  startTime: string
  endTime: string
  intervalInMins: number
  userRank: number
  userCoins: number
  userWinnings: number
  stakesGroup: string
  leaderboardDate: string
  startDate: string
  endDate: string
  isAfterStartTime: boolean
  filterType: string
}

const LeaderboardMessageComponent = ({ leaderboardData }: { leaderboardData: LeaderboardData }): JSX.Element => {
  const { prizePool, paidPlaces, promotionName,  userRank, userWinnings } = leaderboardData

  const titleText = useMemo(() => {
    switch (true) {
      case userRank === 1: return 'Keep playing & hold your rank 1'
      case userRank === 2: return 'Keep playing & hold your rank 2'
      case userRank === 3: return 'Keep playing & hold your rank 3'
      case userRank && userRank <= paidPlaces: return 'Entered the paid positions!'
      case !!userRank : return 'Grind & get in the bubble!'
      default: return 'Play, Rank up, Win!'
    }
  }, [promotionName, userRank, paidPlaces])

  return (
    <View style={styles.LeaderboardDetailsContainer}>
      <CustomFastText style={styles.LeaderboardTitle}>{titleText}</CustomFastText>
      <View style={styles.PrizeContainer}>
        {
          userWinnings
            ? (
              <>
                <CustomFastText style={styles.LeaderboardPrize}>Your Prize </CustomFastText>
                <CustomFastText style={styles.LeaderboardPrizeHighlight}>{translate('common.rupee')}{userWinnings} </CustomFastText>
              </>
            )
            : (
              <>
                <CustomFastText style={styles.LeaderboardPrize}>Prize Pool </CustomFastText>
                <CustomFastText style={styles.LeaderboardPrizeHighlight}>{translate('common.rupee')}{prizePool} </CustomFastText>
                <CustomFastText style={styles.LeaderboardPrize}>  Paid </CustomFastText>
                <CustomFastText style={styles.LeaderboardPrizeHighlight}>{paidPlaces}</CustomFastText>
              </>
            )
        }
      </View>
    </View>
  )
}

const LeaderboardTimerComponent = ({ leaderboardData }: { leaderboardData: LeaderboardData }): JSX.Element => {

  const { startTime, endTime, intervalInMins } = leaderboardData

  const [isIntervalVisible, setIntervalVisible] = useState(false)

  const animatedValue = useSharedValue(1)

  const intervalText = useMemo(() => {
    const roundOffInterval = Math.ceil(intervalInMins / 10) * 10
    if (roundOffInterval >= 120) {
      const minutes = roundOffInterval % 60
      const hours = Math.floor(roundOffInterval / 60)
      return `${hours} hrs ${minutes ? `${minutes} mins` : ''}`
    }
    return `${roundOffInterval} mins`
  }, [intervalInMins])

  const timerText = isIntervalVisible
    ? ` Runs in every ${intervalText}`
    : ` ${transformDateTime(startTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.HH_mm)} : ${transformDateTime(endTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.HH_mm)}`

  const animatedTimingStyle = useAnimatedStyle(() => ({
    width: interpolate(animatedValue.value, [0, 1], [0, isIntervalVisible ? 100 + Math.max(intervalText.length - 7, 0) * 5 : 60] )
  }), [isIntervalVisible])

  const startAnimation = useRef((reverse = true) => {
    if (!reverse) setIntervalVisible((value) => !value)
    animatedValue.value = withDelay(reverse ? 2000 : 100, withTiming(reverse ? 0 : 1, { duration: 1000 }, (finished) => {
      finished && runOnJS(startAnimation)(!reverse)
    }))
  }).current

  useEffect(() => {
    startAnimation()
    return (): void => {
      animatedValue.value = 1
    }
  }, [])

  return (
    <View style={styles.LeaderboardTimerContainer}>
      <Icon name={'watch'} size={10} color={colors.palette.greyB3} />
      <CustomReanimatedFastText style={[styles.TimeText, animatedTimingStyle]} numberOfLines={1} ellipsizeMode={Device.isIOS ? 'clip' : 'tail'}>{timerText}</CustomReanimatedFastText>
    </View>
  )
}

export const CashGameListLeaderboardItem = (props: CashGameListLeaderboardItemProps): JSX.Element | null => {

  const store = useStores()
  const navigation = useNavigation()

  const { cashGame } = props
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardData | null>(null)

  const onPress = useCallback(() => {

    if (cashGame && leaderboardData) {

      const params  = {
        name: leaderboardData.promotionName,
        promotionName: leaderboardData.promotionName,
        gameFormat: LeaderboardGameFormat[cashGame.gameId],
        gameType: LeaderboardGameType.CashLeaderboard,
        groupId: leaderboardData.groupId,
        leaderboardId: leaderboardData.leaderboardId,
        stakesGroup: leaderboardData.stakesGroup,
        leaderboardDate: formatDate(leaderboardData.leaderboardDate, DATE_FORMAT.YYYY_MM_DD),
        leaderboardTime: formatDate(leaderboardData.leaderboardDate, DATE_FORMAT.HH_mm_ss),
        isAfterStartTime: leaderboardData.isAfterStartTime,
        startTime: leaderboardData.startTime,
        endTime: leaderboardData.endTime,
        startDate: leaderboardData.startDate,
        endDate: leaderboardData.endDate,
        filterType: leaderboardData.filterType || 'date_time',
        floatingNavigation: 'back'
      }

      navigation.navigate('LeaderboardInfo', params)

      trackEventCleverTap(TRACK_EVENTS.LB_LOBBY_CLICKED, StoreRef.store?.AuthStore, {
        gameType: cashGame.gameType,
        listType: cashGame.listType,
        bigBlind: cashGame.bigBlind,
        minBuyIn: cashGame.minBuyIn,
        miniGameTypeId: cashGame.miniGameTypeId,
        playersCount: cashGame.playersCount
      })
    }

  }, [cashGame, leaderboardData])

  useEffect(() => {
    (async (): Promise<void> => {
      if (cashGame) {
        const isZoomGame = cashGame.lobbyId === LOBBY_ID.ZOOM_GAME
        const isAllInFold = cashGame.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
        const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
        const data = await store.LeaderboardStore.fetchLeaderboardForTable({ miniGameTypeId: cashGame.miniGameTypeId, bigBlind: cashGame.bigBlind, tournamentTypeId: tournamentTypeId })
        setLeaderboardData(data)
      }
    })()
  }, [])

  if (!leaderboardData) return null

  const { userCoins, userRank } = leaderboardData

  return (
    <CustomTouchableOpacity onPress={onPress}>
      <CustomReanimatedShadowedView style={styles.Container} entering={FadeInUp.springify()}>
        <View style={styles.LeaderboardStatusContainer}>
          <View style={styles.LeaderboardTagContainer}>
            <View style={styles.TagDot}>
              <View style={styles.TagDotInner} />
            </View>
            <CustomFastText style={styles.TagText}>{userCoins ? 'Joined' : 'Live'}</CustomFastText>
          </View>
          <LeaderboardTimerComponent leaderboardData={leaderboardData} />
        </View>
        <View style={styles.ContentContainer}>
          <View>
            {
              userRank === 1
                ? <CustomImage source={getImage( 'leaderboard_winner_round')} style={styles.LeaderboardWinnerImage} resizeMode={'contain'} />
                : <CustomImage source={getImage( 'leaderboard_round')} style={styles.LeaderboardImage} resizeMode={'contain'} />
            }
            {
              userRank && userRank !== 1
                ? (
                  <CustomImageBackground source={getImage('hexagon_black')} style={styles.LeaderboardRankContainer} resizeMode={'contain'} >
                    <CustomFastText style={styles.LeaderboardRank}>{userRank}</CustomFastText>
                  </CustomImageBackground>
                )
                : null
            }
          </View>
          <LeaderboardMessageComponent leaderboardData={leaderboardData} />
          <View style={styles.ArrowContainer}><Icon name={'ios-arrow-forward'} size={12}/></View>
        </View>
      </CustomReanimatedShadowedView>
    </CustomTouchableOpacity>
  )
}
