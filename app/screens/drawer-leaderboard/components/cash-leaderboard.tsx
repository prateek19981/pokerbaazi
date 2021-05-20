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
import { CardView, GenericErrorLottie, IconAvatar, LoadProgress, ScreenHeader, useToaster } from '@components'

import { convertNumberToCommasKLC, images, isSameDate } from '@utils'
import SmallCupIcon from '../assets/small-cup-icon.svg'
import { styles } from '../components/leaderboard-tab.style'
import { FilterButtons } from '../components/filter-buttons/filter-buttons'
import { LeaderBoardGameType } from '../../../models/leaderboard/constant'
import { translate } from '../../../i18n'

import { useStores } from '@models'
import { URL } from '../../static-screen-urls'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'
import Presets from '../../home-cash-games/components/game-list-item/game-list-item.presets'
import moment from 'moment'

export interface TourneyLeaderboard {}

const ITEM_HEIGHT = 274
const ScreenID = 'cashLeaderboard'

const gameTypeBadge = {
  texas: {
    backgroundColor: colors.palette.blue04,
  },
  plo: {
    backgroundColor: colors.palette.redA80,
  },
}

const gameTypeStrip = {
  texas: {
    backgroundColor: colors.palette.blueF4,
  },
  plo: {
    backgroundColor: colors.palette.redFFF,
  },
}
enum GAME_VARIANT{
  texas = `HOLD'EM`,
  plo = 'PLO 4 & 5'
}
export interface CashLeaderboardProps { }

export const CashLeaderboard: React.FunctionComponent<CashLeaderboardProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const [active, setActive] = useState(false)
  const [leaderboardGroup, setLeaderboardGroup] = useState([])
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const leaderboardCashListBanners = rootStore?.AppConfigStore?.banners?.leaderboardCashList

  const {
    fetchHeader,
    updateHeaderOnClick,
    updateleaderboardTypeDetails,
    cashData,
  } = rootStore.LeaderBoardStore

  const fetch = async () => {
    await fetchHeader(ScreenID, LeaderBoardGameType.Cash)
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

  useEffect(() => {
    setLeaderboardGroup(cashData)
  }, [cashData])

  useEffect(() => {
    if (filter === 'texas') {
      const texasHoldem = cashData.filter((item) => {
        return item.gameType === 'texas'
      })
      setLeaderboardGroup(texasHoldem)
    } else if (filter === 'plo') {
      const plo = cashData.filter((item) => {
        return item.gameType === 'plo'
      })
      setLeaderboardGroup(plo)
    } else {
      setLeaderboardGroup(cashData)
    }
  }, [filter])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }
  const showFilterData = (filterType) => {
    setFilter(filterType)
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noLeaderBoardAvailableHeading`)}
      detail={translate(`emptyStateMessages.noLeaderBoardAvailable`)}
      lottieSource={images['image_no_leaderboard']}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.noCashLeaderBoardAvailableActiontext`)}
      onPress={() => { navigation.navigate('BrowserView', { uri: URL.CASH_PROMOTIONS_OFFERS, title: 'Promotions' }) }}
    />
  )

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
      <CardView style={styles.CashCardContainer} isTouchable={true} onPress={() => {
        updateHeaderOnClick(item.id)
        updateleaderboardTypeDetails(LeaderBoardGameType.Cash)
        navigation.navigate('LeaderboardInfo', { gameType: LeaderBoardGameType.Cash, startingIn: timeFormat === '' ? text : `${text.slice(0, text.length - 1)} ${timeFormat}` }) }}>
        <View>
          <Text style={[styles.CardNameText, styles.CashCardNameText]} ellipsizeMode={'tail'} numberOfLines={1}>{item.name}</Text>

          <View style={{ width: 283 }}>
            <Text style={[styles.Description, styles.CashDescription]} numberOfLines={2}>{item.description}</Text>
          </View>
          <View style={[styles.CashValueContainer, gameTypeStrip[item.gameType]]}>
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
        <View style={[styles.GameTypeBadge, gameTypeBadge[item.gameType]]}>
          <Text style={styles.GameTypeBadgeText}>{GAME_VARIANT[item.gameType]}</Text>
        </View>
      </CardView>

    )
  }, [])

  return (
    <View style={styles.Container}>
      {leaderboardCashListBanners && <TinyCarousel tournamentBanners={leaderboardCashListBanners} />}
      <View style={[styles.FilterContainer, leaderboardCashListBanners && styles.FilterContainerBanners]}>
        <FilterButtons
          filters={['All Leaderboards', 'Texas Holdem', 'PLO 4 & 5']} toggleData={showFilterData}
        />
      </View>

      <View style={styles.FlatListContainer}>
        {isLoading ? (<LoadProgress visible={true} />)
          : (
            <FlatList
              contentContainerStyle={styles.PB}
              data={leaderboardGroup}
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
