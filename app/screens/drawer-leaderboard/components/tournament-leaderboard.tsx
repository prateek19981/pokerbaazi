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
import { CardView, GenericErrorLottie, LoadProgress, useToaster } from '@components'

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

  useToaster(ScreenID, rootStore.LeaderBoardStore)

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
    const endTime = moment(item.endTime, "HH:mm:ss")
    const isAfterEndTime = currentTime.isAfter(endTime)
    const isEndDateToday = isSameDate(new Date(item.endDate))
    if (item.isActive) {
      return { text: 'Active Now' }
    } else if (new Date(item.endDate) < new Date() || (isEndDateToday && isAfterEndTime)) {
      return { buttonStyle: { backgroundColor: colors.palette.redC5 }, text: 'Finished' }
    } else {
      let time
      let timeFormat = 'hrs'
      if (new Date(item?.startDate) < new Date()) {
        const startTime = moment(item.intervals[0]?.startTime, "HH:mm:ss")
        const _time = startTime.diff(currentTime, 'hours')
        if (_time === 0) {
          const timeInMin = startTime.diff(currentTime, 'minutes')
          time = timeInMin <= 0 ? 'Starting soon' : `${timeInMin}m`
          timeFormat = timeInMin <= 0 ? '' : 'mins'
        } else if (_time < 0) {
          time = `${24 + _time}h`
        } else {
          time = `${_time}h`
        }
      } else {
        const startDate = moment(new Date(`${item.startDate} ${item.startTime}`))
        const currentDate = moment(new Date())
        const _time = startDate.diff(currentDate, 'days')
        if (_time > 0) {
          time = `${_time}d`
          timeFormat = 'days'
        } else {
          const timeInHrs = startDate.diff(currentDate, 'hours')
          const timeInMin = startDate.diff(currentDate, 'minutes')
          if (timeInHrs > 0) {
            time = `${timeInHrs}h`
          } else {
            time = timeInMin <= 0 ? 'Starting soon' : `${timeInMin}m`
            timeFormat = timeInMin <= 0 ? '' : 'mins'
          }
        }

      }

      return {
        buttonStyle: { backgroundColor: 'none', borderWidth: 1 },
        textStyle: { color: colors.palette.black },
        text: timeFormat === '' ? time : `Starts in ${time}`,
        arrowStyle: { borderColor: colors.palette.black },
        timeFormat: timeFormat
      }
    }
  }

  const renderItem = useCallback(({ item, index }) => {
    const { buttonStyle = {}, textStyle = {}, text, arrowStyle = {}, timeFormat } = renderButtonText(item)
    return (
      <CardView style={[styles.CashCardContainer, { paddingTop: 15 }]} isTouchable={true} onPress={() => {
        updateHeaderOnClick(item.id)
        updateleaderboardTypeDetails(LeaderBoardGameType.Tournament)
        navigation.navigate('LeaderboardInfo', { gameType: LeaderBoardGameType.Tournament, startingIn: timeFormat === '' ? text : `${text.slice(0, text.length - 1)} ${timeFormat}` }) }}>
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
