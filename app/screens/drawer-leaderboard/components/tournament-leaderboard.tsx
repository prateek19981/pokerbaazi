import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  View,
  Text,
  FlatList,
  InteractionManager,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { colors, Icon } from '@theme'
import { CardView, GenericErrorLottie, LoadProgress } from '@components'

import { convertNumberToCommasKLC, Device, images, isSameDate } from '@utils'
import SmallCupIcon from '../assets/small-cup-icon.svg'
import { styles } from './leaderboard-tab.style'
import { LeaderBoardGameType } from '../../../models/leaderboard/constant'
import { translate } from '../../../i18n'

import { useStores } from '@models'
import { URL } from '../../static-screen-urls'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'
import moment from 'moment'

export interface TourneyLeaderboard {}

const ITEM_HEIGHT = 274
const ScreenID = 'tournamentLeaderboard'

export interface TournamentLeaderboardProps {
}

export const TournamentLeaderboard: React.FunctionComponent<TournamentLeaderboardProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const [isLoading, setIsLoading] = useState(true)

  const {
    fetchHeader,
    updateHeaderOnClick,
    tournamentData,
    updateleaderboardTypeDetails
  } = rootStore.LeaderBoardStore

  const leaderboardTournamentListBanners = rootStore?.AppConfigStore?.banners?.leaderboardTournamentList

  const fetch = async () => {
    await fetchHeader(ScreenID, LeaderBoardGameType.Tournament)
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
        setIsLoading(false)
      })()
    })
    return () => { task.cancel() }
  }, [])

  // TODO - refactor both cash and tournament leaderboard tab
  const renderButtonText = (item) => {
    const currentTime = moment(moment().format("HH:mm:ss"), "HH:mm:ss")
    const lbStartTime = moment(item.startTime, "HH:mm:ss")
    const lbEndTime = moment(item.endTime, "HH:mm:ss")
    const isAfterEndTime = currentTime.isAfter(lbEndTime)
    const isAfterStartTime = currentTime.isAfter(lbStartTime)
    const isEndDateToday = isSameDate(new Date(item.endDate))
    const isStartDateToday = isSameDate(new Date(item.startDate))
    const intervalInfo = item?.intervals.map(i => {
      const _startTime = moment(i.startTime, "HH:mm:ss")
      const _endTime = moment(i.endTime, "HH:mm:ss")
      const inBetweenInterval = currentTime.isBetween(_startTime, _endTime)
      const diff = _startTime.diff(currentTime, 'seconds')
      const isActive = !(new Date(`${item.endDate} ${item.endTime}`) < new Date() || (isEndDateToday && isAfterEndTime)) && (new Date(`${item?.startDate} ${item.startTime}`) < new Date() || (isStartDateToday && isAfterStartTime)) && (diff === 0 || inBetweenInterval)
      return { diff, isActive, startTime: i.startTime }
    }) || []
    const isIntervalActive = intervalInfo.filter(i => i.isActive).length > 0
    const startTimeForNextInterval = intervalInfo.filter(i => i.diff > 0).reduce((prev, curr) => prev?.diff < curr?.diff ? prev : curr, null)

    if (item.isActive || isIntervalActive) {
      return { text: 'Active Now', isIntervalActive }
    } else if (new Date(`${item.endDate} ${item.endTime}`) < new Date() || (isEndDateToday && isAfterEndTime)) {
      return { buttonStyle: { backgroundColor: colors.palette.redC5 }, text: 'Finished', finished: true }
    } else {
      let time
      let alreadyStarted = false
      if (new Date(item?.startDate) < new Date()) {
        const leaderboardStartTime = startTimeForNextInterval?.startTime || (item.intervals?.[0]?.startTime ?? item.startTime)
        const startTime = moment(leaderboardStartTime, "HH:mm:ss")
        const _time = startTime.diff(currentTime, 'hours')
        if (_time === 0) {
          const timeInMin = startTime.diff(currentTime, 'minutes')
          time = timeInMin <= 0 ? 'Starting soon' : `${timeInMin}m`
          alreadyStarted = timeInMin <= 0
        } else if (_time < 0) {
          time = `${24 + _time}h`
        } else {
          time = `${_time}h`
        }
      } else {
        const startDate = moment(new Date(`${item.startDate} ${item.startTime}`))
        const currentDate = moment(new Date()).utc(true)
        const _time = startDate.diff(currentDate, 'days')
        if (_time > 0) {
          time = `${_time}d`
        } else {
          const timeInHrs = startDate.diff(currentDate, 'hours')
          const timeInMin = startDate.diff(currentDate, 'minutes')
          if (timeInHrs > 0) {
            time = `${timeInHrs}h`
          } else {
            time = timeInMin <= 0 ? 'Starting soon' : `${timeInMin}m`
            alreadyStarted = timeInMin <= 0
          }
        }
      }
      return {
        buttonStyle: { backgroundColor: 'none', borderWidth: 1 },
        textStyle: { color: colors.palette.black },
        text: alreadyStarted ? time : `Starts in ${time}`,
        arrowStyle: { borderColor: colors.palette.black },
      }
    }
  }

  const renderItem = useCallback(({ item, index }) => {
    const { buttonStyle = {}, textStyle = {}, text, arrowStyle = {}, isIntervalActive = false, finished = false } = renderButtonText(item)
    return (
      <CardView style={[styles.CashCardContainer, { paddingTop: 15 }]} isTouchable={true} onPress={() => {
        updateHeaderOnClick(item.id)
        updateleaderboardTypeDetails(LeaderBoardGameType.Tournament)
        navigation.navigate('LeaderboardInfo', { gameType: LeaderBoardGameType.Tournament, startingIn: text, isIntervalActive, leaderBoardFinished: finished }) }}>
        <View>
          <Text style={[styles.CardNameText, styles.CashCardNameText]} ellipsizeMode={'tail'} numberOfLines={1}>{item.name}</Text>

          <View style={{ width: 283 }}>
            <Text style={[styles.Description, styles.CashDescription]} numberOfLines={2}>{item.description}</Text>
          </View>
          <View style={[styles.CashValueContainer, { backgroundColor: colors.palette.greyFA }]}>
            <View style={styles.CashItemContainer}>
              <SmallCupIcon/>
              <Text style={[styles.ValueText, styles.PrizeText]}> {`\u20B9 ${convertNumberToCommasKLC(item.prizePool, true, false)}`}</Text>
            </View>
            <View style={styles.CashItemContainer}>
              <Icon name={'player-icon'} color={colors.palette.greyA2}/>
              <Text style={styles.ValueText}> {item.paidPlaces}</Text>
            </View>
            <View
              style={[styles.ActiveTextContainer, buttonStyle]}
            >
              <Text style={[styles.ActiveText, textStyle]}>{text}</Text>
              <View style={styles.ArrowWrapper}>
                <View
                  style={[styles.Arrow, arrowStyle]}
                />
              </View>
            </View>
          </View>
        </View>
      </CardView>

    )
  }, [])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noLeaderBoardAvailableHeading`)}
      detail={translate(`emptyStateMessages.noLeaderBoardAvailable`)}
      lottieSource={images['image_no_leaderboard']}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.noTourneyLeaderBoardAvailableActiontext`)}
      onPress={() => { navigation.navigate('BrowserView', { uri: URL.TOURNAMENT_PROMOTIONS_OFFERS, title: 'Promotions' }) }}
    />
  )
  return (
    <View style={styles.Container}>
      {leaderboardTournamentListBanners && <TinyCarousel tournamentBanners={leaderboardTournamentListBanners} />}
      <View style={[styles.FlatListContainer, { paddingTop: 0 }]}>
        {isLoading ? (<LoadProgress visible={true} />)
          : (
            <FlatList
              contentContainerStyle={styles.PB}
              data={tournamentData}
              getItemLayout={getItemLayout}
              renderItem={renderItem}
              keyExtractor={(item) => String(item.id)}
              onEndReachedThreshold={0.7}
              ListEmptyComponent={listEmptyComponent}
            />
          )
        }
      </View>
    </View>
  )
})
